package ma.enset.ebankbackend.services;

import ma.enset.ebankbackend.dto.AccountDTO;
import ma.enset.ebankbackend.entities.BankAccount;

import java.util.List;

public interface AccountService {

    // AGENT
    BankAccount createAccount(AccountDTO dto);

    // CLIENT
    List<BankAccount> getAccountsByUsername(String username);

    // CLIENT
    void transfer(String sourceRib, String destRib, double amount, String motif);
}
