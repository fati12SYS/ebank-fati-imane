package ma.enset.ebankbackend.entities;

import jakarta.persistence.*;
import lombok.*;

import java.util.Date;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Operation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Date date;

    private String type; // DEBIT / CREDIT

    private double amount;

    private String label;

    @ManyToOne
    private BankAccount bankAccount;
}
