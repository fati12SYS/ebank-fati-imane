package ma.enset.ebankbackend.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class OperationDTO {

    private LocalDateTime date;
    private String type;
    private double amount;
    private String label;
}
