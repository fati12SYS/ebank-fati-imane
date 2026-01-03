package ma.enset.ebankbackend.services.impl;

import lombok.RequiredArgsConstructor;
import ma.enset.ebankbackend.dto.TransferRequestDto;
import ma.enset.ebankbackend.entities.BankAccount;
import ma.enset.ebankbackend.entities.Operation;
import ma.enset.ebankbackend.enums.AccountStatus;
import ma.enset.ebankbackend.repositories.BankAccountRepository;
import ma.enset.ebankbackend.repositories.OperationRepository;
import ma.enset.ebankbackend.services.TransferService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Date;

@Service
@Transactional
@RequiredArgsConstructor
public class TransferServiceImpl implements TransferService {

    private final BankAccountRepository bankAccountRepository;
    private final OperationRepository operationRepository;

    @Override
    public void transfer(TransferRequestDto dto) {

        BankAccount source = bankAccountRepository.findByRib(dto.getSourceRib())
                .orElseThrow(() -> new RuntimeException("Compte source introuvable"));

        BankAccount destination = bankAccountRepository.findByRib(dto.getDestRib())
                .orElseThrow(() -> new RuntimeException("Compte destinataire introuvable"));

        // RG_11 : compte source ouvert
        if (!source.getStatus().equals(AccountStatus.OUVERT)) {
            throw new RuntimeException("Compte source non actif");
        }

        // RG_12 : solde suffisant
        if (source.getBalance() < dto.getAmount()) {
            throw new RuntimeException("Solde insuffisant");
        }

        // RG_13 & RG_14 : mise à jour soldes
        source.setBalance(source.getBalance() - dto.getAmount());
        destination.setBalance(destination.getBalance() + dto.getAmount());

        bankAccountRepository.save(source);
        bankAccountRepository.save(destination);

        // ============================
        // RG_15 : OPERATION DEBIT
        // ============================
        Operation debit = new Operation();
        debit.setDate(new Date()); // ✅ java.util.Date
        debit.setAmount(dto.getAmount());
        debit.setLabel("Virement vers " + dto.getDestRib() + " - " + dto.getMotif());
        debit.setType("DEBIT"); // ✅ String
        debit.setBankAccount(source);

        // ============================
        // RG_15 : OPERATION CREDIT
        // ============================
        Operation credit = new Operation();
        credit.setDate(new Date()); // ✅ java.util.Date
        credit.setAmount(dto.getAmount());
        credit.setLabel("Virement reçu de " + dto.getSourceRib() + " - " + dto.getMotif());
        credit.setType("CREDIT"); // ✅ String
        credit.setBankAccount(destination);

        operationRepository.save(debit);
        operationRepository.save(credit);
    }
}
