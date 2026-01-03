package ma.enset.ebankbackend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

// dto/AgentDashboardDto.java
@Data
@AllArgsConstructor
@NoArgsConstructor
public class AgentDashboardDto {
    private long totalClients;
    private long totalAccounts;
    private long openAccounts;
    private long blockedAccounts;
    private long closedAccounts;
}
