package ma.enset.ebankbackend.web;

import lombok.RequiredArgsConstructor;
import ma.enset.ebankbackend.dto.AccountDTO;
import ma.enset.ebankbackend.dto.TransferRequestDto;
import ma.enset.ebankbackend.entities.BankAccount;
import ma.enset.ebankbackend.services.AccountService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/accounts")
@RequiredArgsConstructor
public class AccountController {

    private final AccountService accountService;

    @GetMapping("/my")
    public List<BankAccount> getMyAccounts(Authentication authentication) {
        return accountService.getAccountsByUsername(authentication.getName());
    }

    @PostMapping("/transfer")
    public void transfer(@RequestBody TransferRequestDto dto) {
        accountService.transfer(
                dto.getSourceRib(),
                dto.getDestRib(),
                dto.getAmount(),
                dto.getMotif()
        );
    }
}
