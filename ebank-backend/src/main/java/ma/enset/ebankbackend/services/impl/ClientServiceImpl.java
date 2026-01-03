package ma.enset.ebankbackend.services.impl;

import lombok.RequiredArgsConstructor;
import ma.enset.ebankbackend.dto.ClientDto;
import ma.enset.ebankbackend.entities.Client;
import ma.enset.ebankbackend.entities.User;
import ma.enset.ebankbackend.enums.RoleName;
import ma.enset.ebankbackend.repositories.ClientRepository;
import ma.enset.ebankbackend.repositories.UserRepository;
import ma.enset.ebankbackend.services.ClientService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ClientServiceImpl implements ClientService {

    private final ClientRepository clientRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public Client addNewClient(ClientDto dto) {

        // RG_4 — Numéro d’identité unique
        if (clientRepository.findByIdentityNumber(dto.getIdentityNumber()).isPresent()) {
            throw new RuntimeException("Le numéro d’identité existe déjà !");
        }

        // RG_6 — Email unique
        if (clientRepository.findByEmail(dto.getEmail()).isPresent()) {
            throw new RuntimeException("L’adresse mail existe déjà !");
        }

        // ----- Création du USER associé -----
        User user = new User();
        user.setUsername(dto.getEmail()); // login = email

        // Mot de passe généré = CIN
        String generatedPassword = dto.getIdentityNumber();
        user.setPassword(passwordEncoder.encode(generatedPassword));

        user.setRole(RoleName.CLIENT);
        userRepository.save(user);

        // ----- Création du CLIENT -----
        Client client = new Client();
        client.setFirstName(dto.getFirstName());
        client.setLastName(dto.getLastName());
        client.setEmail(dto.getEmail());
        client.setBirthDate(dto.getBirthDate());
        client.setIdentityNumber(dto.getIdentityNumber());
        client.setPostalAddress(dto.getPostalAddress());
        client.setUser(user);

        return clientRepository.save(client);
    }

    // ⭐⭐ AJOUT : Récupérer tous les clients
    @Override
    public List<Client> getAllClients() {
        return clientRepository.findAll();
    }
}
