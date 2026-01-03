package ma.enset.ebankbackend.repositories;

import ma.enset.ebankbackend.entities.BankAccount;
import ma.enset.ebankbackend.entities.Operation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OperationRepository extends JpaRepository<Operation, Long> {

    // ✅ 10 dernières opérations du compte
    List<Operation> findTop10ByBankAccountOrderByDateDesc(BankAccount bankAccount);
}
