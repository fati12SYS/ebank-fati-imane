package ma.enset.ebankbackend.repositories;

import ma.enset.ebankbackend.entities.BankAccount;
import ma.enset.ebankbackend.entities.Client;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

import ma.enset.ebankbackend.enums.AccountStatus;

public interface BankAccountRepository extends JpaRepository<BankAccount, Long> {

    Optional<BankAccount> findByRib(String rib);

    List<BankAccount> findByClient(Client client);

    // 🔵 AJOUT POUR DASHBOARD AGENT (SAFE)
    long countByStatus(AccountStatus status);
}
