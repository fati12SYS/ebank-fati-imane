package ma.enset.ebankbackend.repositories;

import ma.enset.ebankbackend.entities.Client;
import ma.enset.ebankbackend.entities.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
public interface ClientRepository extends JpaRepository<Client, Long> {

    Optional<Client> findByIdentityNumber(String identityNumber);
    Optional<Client> findByUserUsername(String username);
    Optional<Client> findByEmail(String email);

    // UC-4 / UC-5
    Optional<Client> findByUser(User user);
}



