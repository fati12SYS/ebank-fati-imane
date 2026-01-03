package ma.enset.ebankbackend.dto;
import lombok.Data;

@Data
public class TransferRequestDto {
    private String sourceRib;
    private String destRib;
    private double amount;
    private String motif;
}
