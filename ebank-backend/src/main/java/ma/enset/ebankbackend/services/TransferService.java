package ma.enset.ebankbackend.services;

import ma.enset.ebankbackend.dto.TransferRequestDto;

public interface TransferService {
    void transfer(TransferRequestDto dto);
}
