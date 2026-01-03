package ma.enset.ebankbackend.entities;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.util.List;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Client {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "first_name", nullable = false)
    private String firstName;

    @Column(name = "last_name", nullable = false)
    private String lastName;

    @Column(unique = true, nullable = false)
    private String email;

    @Column(name = "identity_number", unique = true, nullable = false)
    private String identityNumber;

    @Column(name = "birth_date", nullable = false)
    private LocalDate birthDate;

    @Column(name = "postal_address", nullable = false)
    private String postalAddress;

    @OneToOne
    @JoinColumn(name = "user_id", unique = true)
    private User user;

    // 🔥 ÉVITE LA BOUCLE INFINIE JSON
    @OneToMany(mappedBy = "client")
    @JsonIgnore
    private List<BankAccount> accounts;
}
