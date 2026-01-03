package ma.enset.ebankbackend.services.impl;

import lombok.RequiredArgsConstructor;
import ma.enset.ebankbackend.dto.BankAccountDto;
import ma.enset.ebankbackend.entities.BankAccount;
import ma.enset.ebankbackend.entities.Client;
import ma.enset.ebankbackend.entities.User;
import ma.enset.ebankbackend.repositories.BankAccountRepository;
import ma.enset.ebankbackend.repositories.ClientRepository;
import ma.enset.ebankbackend.repositories.UserRepository;
import ma.enset.ebankbackend.services.BankAccountService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BankAccountServiceImpl implements BankAccountService {

    private final UserRepository userRepository;
    private final ClientRepository clientRepository;
    private final BankAccountRepository bankAccountRepository;

    @Override
    public List<BankAccountDto> getAccountsByUsername(String username) {

        // 1️⃣ Récupérer l'utilisateur connecté
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // 2️⃣ Récupérer le client lié à l'utilisateur
        Client client = clientRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Client not found"));

        // 3️⃣ Récupérer les comptes bancaires du client
        List<BankAccount> accounts = bankAccountRepository.findByClient(client);

        // 4️⃣ Mapping Entity → DTO
        return accounts.stream()
                .map(account -> {
                    BankAccountDto dto = new BankAccountDto();
                    dto.setRib(account.getRib());
                    dto.setBalance(account.getBalance());
                    dto.setStatus(account.getStatus().name()); // ENUM → String
                    return dto;
                })
                .toList();
    }
}
