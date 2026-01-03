package ma.enset.ebankbackend.services;
import lombok.RequiredArgsConstructor;
import ma.enset.ebankbackend.dto.AgentDashboardDto;
import ma.enset.ebankbackend.enums.AccountStatus;
import ma.enset.ebankbackend.repositories.BankAccountRepository;
import ma.enset.ebankbackend.repositories.ClientRepository;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AgentDashboardService {

    private final ClientRepository clientRepository;
    private final BankAccountRepository bankAccountRepository;

    public AgentDashboardDto getDashboard() {
        return new AgentDashboardDto(
                clientRepository.count(),
                bankAccountRepository.count(),
                bankAccountRepository.countByStatus(AccountStatus.OUVERT),
                bankAccountRepository.countByStatus(AccountStatus.BLOQUE),
                bankAccountRepository.countByStatus(AccountStatus.CLOTURE)
        );
    }
}
