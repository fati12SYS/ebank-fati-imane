package ma.enset.ebankbackend.services;

import ma.enset.ebankbackend.dto.ClientDto;
import ma.enset.ebankbackend.entities.Client;

import java.util.List;

public interface ClientService {
    Client addNewClient(ClientDto dto);
    List<Client> getAllClients(); // 👈 ajouter ceci
}

