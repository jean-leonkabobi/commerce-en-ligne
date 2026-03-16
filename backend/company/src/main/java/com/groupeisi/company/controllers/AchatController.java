package com.groupeisi.company.controllers;

import com.groupeisi.company.dto.AchatDto;
import com.groupeisi.company.service.AchatService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Date;
import java.util.List;

@RestController
@RequestMapping("/api/achats")
@CrossOrigin(origins = "*")
public class AchatController {

    private final AchatService achatService;

    public AchatController(AchatService achatService) {
        this.achatService = achatService;
    }

    @GetMapping
    public ResponseEntity<List<AchatDto>> getAllAchats() {
        return ResponseEntity.ok(achatService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<AchatDto> getAchatById(@PathVariable Long id) {
        return achatService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/produit/{productId}")
    public ResponseEntity<List<AchatDto>> getAchatsByProduct(@PathVariable Long productId) {
        return ResponseEntity.ok(achatService.findByProductId(productId));
    }

    @GetMapping("/periode")
    public ResponseEntity<List<AchatDto>> getAchatsByPeriode(
            @RequestParam @DateTimeFormat(pattern = "yyyy-MM-dd") Date startDate,
            @RequestParam @DateTimeFormat(pattern = "yyyy-MM-dd") Date endDate) {
        return ResponseEntity.ok(achatService.findByDateRange(startDate, endDate));
    }

    @PostMapping
    public ResponseEntity<AchatDto> createAchat(@Valid @RequestBody AchatDto achatDto) {
        try {
            AchatDto created = achatService.save(achatDto);
            return new ResponseEntity<>(created, HttpStatus.CREATED);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAchat(@PathVariable Long id) {
        try {
            achatService.delete(id);
            return ResponseEntity.noContent().build();
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }
}