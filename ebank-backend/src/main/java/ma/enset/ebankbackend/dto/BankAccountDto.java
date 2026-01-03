package ma.enset.ebankbackend.dto;

import lombok.Data;

@Data
public class BankAccountDto {

    private String rib;
    private double balance;
    private String status;   // ⚠️ String, pas enum

    // ✅ CONSTRUCTEUR VIDE (OBLIGATOIRE)
    public BankAccountDto() {
    }
}
