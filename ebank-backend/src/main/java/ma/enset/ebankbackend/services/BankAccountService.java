package ma.enset.ebankbackend.services;

import ma.enset.ebankbackend.dto.BankAccountDto;

import java.util.List;

public interface BankAccountService {

    List<BankAccountDto> getAccountsByUsername(String username);
}
