package com.groupeisi.company.controllers;

import com.groupeisi.company.dto.VenteDto;
import com.groupeisi.company.service.VenteService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Date;
import java.util.List;

@RestController
@RequestMapping("/api/ventes")
@CrossOrigin(origins = "*")
public class VenteController {

    private final VenteService venteService;

    public VenteController(VenteService venteService) {
        this.venteService = venteService;
    }

    @GetMapping
    public ResponseEntity<List<VenteDto>> getAllVentes() {
        return ResponseEntity.ok(venteService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<VenteDto> getVenteById(@PathVariable Long id) {
        return venteService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/produit/{productId}")
    public ResponseEntity<List<VenteDto>> getVentesByProduct(@PathVariable Long productId) {
        return ResponseEntity.ok(venteService.findByProductId(productId));
    }

    @GetMapping("/periode")
    public ResponseEntity<List<VenteDto>> getVentesByPeriode(
            @RequestParam @DateTimeFormat(pattern = "yyyy-MM-dd") Date startDate,
            @RequestParam @DateTimeFormat(pattern = "yyyy-MM-dd") Date endDate) {
        return ResponseEntity.ok(venteService.findByDateRange(startDate, endDate));
    }

    @PostMapping
    public ResponseEntity<VenteDto> createVente(@Valid @RequestBody VenteDto venteDto) {
        try {
            VenteDto created = venteService.save(venteDto);
            return new ResponseEntity<>(created, HttpStatus.CREATED);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(null);
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteVente(@PathVariable Long id) {
        try {
            venteService.delete(id);
            return ResponseEntity.noContent().build();
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }
}