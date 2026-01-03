package ma.enset.ebankbackend.entities;

import jakarta.persistence.*;
import lombok.Data;
import ma.enset.ebankbackend.enums.AccountStatus;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Data   // 🔥 GÉNÈRE getters + setters
public class BankAccount {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "account_number", nullable = false, unique = true)
    private String accountNumber;

    private double balance;

    @Column(nullable = false, unique = true)
    private String rib;

    @Enumerated(EnumType.STRING)
    private AccountStatus status;

    @ManyToOne
    private Client client;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;
}
