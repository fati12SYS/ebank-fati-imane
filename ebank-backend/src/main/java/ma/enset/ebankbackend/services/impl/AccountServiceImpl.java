package ma.enset.ebankbackend.services.impl;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import ma.enset.ebankbackend.dto.AccountDTO;
import ma.enset.ebankbackend.entities.BankAccount;
import ma.enset.ebankbackend.entities.Client;
import ma.enset.ebankbackend.entities.Operation;
import ma.enset.ebankbackend.enums.AccountStatus;
import ma.enset.ebankbackend.repositories.BankAccountRepository;
import ma.enset.ebankbackend.repositories.ClientRepository;
import ma.enset.ebankbackend.repositories.OperationRepository;
import ma.enset.ebankbackend.services.AccountService;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AccountServiceImpl implements AccountService {

    private final ClientRepository clientRepository;
    private final BankAccountRepository bankAccountRepository;
    private final OperationRepository operationRepository;

    @Override
    public BankAccount createAccount(AccountDTO dto) {
        Client client = clientRepository.findByIdentityNumber(dto.getIdentityNumber())
                .orElseThrow(() -> new RuntimeException("Client introuvable"));

        BankAccount account = new BankAccount();
        account.setClient(client);
        account.setRib(dto.getRib());
        account.setBalance(0.0);
        account.setStatus(AccountStatus.OUVERT);
        account.setAccountNumber("ACC-" + UUID.randomUUID());

        return bankAccountRepository.save(account);
    }

    @Override
    public List<BankAccount> getAccountsByUsername(String username) {
        Client client = clientRepository.findByUserUsername(username)
                .orElseThrow(() -> new RuntimeException("Client introuvable"));

        return bankAccountRepository.findByClient(client);
    }

    @Override
    @Transactional
    public void transfer(String sourceRib, String destRib, double amount, String motif) {

        BankAccount source = bankAccountRepository.findByRib(sourceRib)
                .orElseThrow(() -> new RuntimeException("Compte source introuvable"));

        BankAccount dest = bankAccountRepository.findByRib(destRib)
                .orElseThrow(() -> new RuntimeException("Compte destination introuvable"));

        if (source.getBalance() < amount) {
            throw new RuntimeException("Solde insuffisant");
        }

        source.setBalance(source.getBalance() - amount);
        dest.setBalance(dest.getBalance() + amount);

        bankAccountRepository.save(source);
        bankAccountRepository.save(dest);

        operationRepository.save(new Operation(
                null, new Date(), "DEBIT", amount,
                motif != null ? motif : "Virement", source
        ));

        operationRepository.save(new Operation(
                null, new Date(), "CREDIT", amount,
                motif != null ? motif : "Virement", dest
        ));
    }
}
