package ma.enset.ebankbackend.dto;

import lombok.Data;

import java.time.LocalDate;

@Data
public class ClientDto {
    private String identityNumber;
    private String firstName;
    private String lastName;
    private LocalDate birthDate;
    private String email;
    private String postalAddress;
}
