package ma.enset.ebankbackend.services.impl;

import lombok.RequiredArgsConstructor;
import ma.enset.ebankbackend.entities.BankAccount;
import ma.enset.ebankbackend.repositories.BankAccountRepository;
import ma.enset.ebankbackend.repositories.OperationRepository;
import ma.enset.ebankbackend.services.DashboardService;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class DashboardServiceImpl implements DashboardService {

    private final BankAccountRepository bankAccountRepository;
    private final OperationRepository operationRepository;

    @Override
    public Object getDashboard(String username, String rib) {

        BankAccount account = bankAccountRepository.findByRib(rib)
                .orElseThrow();

        if (!account.getClient().getUser().getUsername().equals(username)) {
            throw new RuntimeException("Accès refusé");
        }

        Map<String, Object> dashboard = new HashMap<>();
        dashboard.put("rib", account.getRib());
        dashboard.put("balance", account.getBalance());
        dashboard.put("operations",
                operationRepository.findTop10ByBankAccountOrderByDateDesc(account)
        );

        return dashboard;
    }
}
