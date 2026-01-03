package ma.enset.ebankbackend.web;

import lombok.RequiredArgsConstructor;
import ma.enset.ebankbackend.dto.TransferRequestDto;
import ma.enset.ebankbackend.services.TransferService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
@RestController
@RequestMapping("/api/client/transfers")
@RequiredArgsConstructor
@PreAuthorize("hasRole('CLIENT')")
public class TransferController {

    private final TransferService transferService;

    @PostMapping
    public ResponseEntity<?> doTransfer(@RequestBody TransferRequestDto dto) {
        try {
            transferService.transfer(dto);
            return ResponseEntity.ok("Virement effectué avec succès");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
