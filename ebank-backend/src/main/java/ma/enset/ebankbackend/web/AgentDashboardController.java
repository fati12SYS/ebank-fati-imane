package ma.enset.ebankbackend.web;

import lombok.RequiredArgsConstructor;
import ma.enset.ebankbackend.dto.AgentDashboardDto;
import ma.enset.ebankbackend.services.AgentDashboardService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/agent")
@RequiredArgsConstructor
@PreAuthorize("hasRole('AGENT_GUICHET')")
public class AgentDashboardController {

    private final AgentDashboardService dashboardService;

    @GetMapping("/dashboard")
    public AgentDashboardDto getDashboard() {
        return dashboardService.getDashboard();
    }
}
