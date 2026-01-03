package ma.enset.ebankbackend.entities;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import ma.enset.ebankbackend.enums.RoleName;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String username; // login ou email

    @JsonIgnore   // ❗ Ne jamais renvoyer le password dans la réponse JSON
    @Column(nullable = false)
    private String password;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private RoleName role;  // CLIENT / AGENT_GUICHET

    @JsonIgnore // ❗ Évite boucle infinie (client → user → client)
    @OneToOne(mappedBy = "user")
    private Client client;
}
