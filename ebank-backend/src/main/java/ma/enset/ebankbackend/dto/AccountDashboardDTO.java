package ma.enset.ebankbackend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AccountDashboardDTO {

    private String rib;
    private double balance;
    private List<OperationDTO> operations;
}