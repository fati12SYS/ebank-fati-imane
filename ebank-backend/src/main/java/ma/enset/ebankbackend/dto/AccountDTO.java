package ma.enset.ebankbackend.dto;

import lombok.Data;

@Data
public class AccountDTO {
    private String identityNumber;   // CIN du client
    private String rib;              // RIB du compte bancaire
}
