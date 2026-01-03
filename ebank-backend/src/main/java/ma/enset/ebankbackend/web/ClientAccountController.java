package ma.enset.ebankbackend.web;

import lombok.RequiredArgsConstructor;
import ma.enset.ebankbackend.dto.BankAccountDto;
import ma.enset.ebankbackend.services.BankAccountService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/client")
@RequiredArgsConstructor
public class ClientAccountController {

    private final BankAccountService bankAccountService;

    // UC-4 : consulter les comptes du client connecté
    @GetMapping("/accounts")
    public List<BankAccountDto> getMyAccounts(Authentication authentication) {
        String username = authentication.getName(); // ali@test.com
        return bankAccountService.getAccountsByUsername(username);
    }
}
