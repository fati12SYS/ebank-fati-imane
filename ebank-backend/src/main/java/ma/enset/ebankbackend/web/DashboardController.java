package ma.enset.ebankbackend.web;

import lombok.RequiredArgsConstructor;
import ma.enset.ebankbackend.services.DashboardService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping("/{rib}")
    public Object getDashboard(
            @PathVariable String rib,
            Authentication authentication
    ) {
        return dashboardService.getDashboard(authentication.getName(), rib);
    }
}
