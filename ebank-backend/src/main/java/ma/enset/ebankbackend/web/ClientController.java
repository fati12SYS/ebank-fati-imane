package ma.enset.ebankbackend.web;

import lombok.RequiredArgsConstructor;
import ma.enset.ebankbackend.entities.Client;
import ma.enset.ebankbackend.repositories.ClientRepository;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/client")
@RequiredArgsConstructor
public class ClientController {

    private final ClientRepository clientRepository;

    // =========================
    // 👤 CLIENT CONNECTÉ
    // =========================
    @GetMapping("/me")
    @PreAuthorize("hasRole('CLIENT')")
    public Client getMe(Authentication authentication) {
        return clientRepository
                .findByUserUsername(authentication.getName())
                .orElseThrow();
    }

    // =========================
    // 🧑‍💼 AGENT – CRÉER CLIENT
    // =========================
    @PostMapping
    @PreAuthorize("hasRole('AGENT_GUICHET')")
    public Client createClient(@RequestBody Client client) {
        return clientRepository.save(client);
    }
}
