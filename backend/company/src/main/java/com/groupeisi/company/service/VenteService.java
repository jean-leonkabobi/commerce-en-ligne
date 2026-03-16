// VenteService.java
package com.groupeisi.company.service;

import com.groupeisi.company.dto.VenteDto;
import com.groupeisi.company.entities.Vente;
import com.groupeisi.company.entities.Produit;
import com.groupeisi.company.dao.VenteRepository;
import com.groupeisi.company.dao.ProduitRepository;
import com.groupeisi.company.mapper.VenteMapper;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.Date;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
@Slf4j
public class VenteService {

    private final VenteRepository venteRepository;
    private final ProduitRepository produitRepository;
    private final VenteMapper venteMapper;

    public VenteService(VenteRepository venteRepository,
                        ProduitRepository produitRepository,
                        VenteMapper venteMapper) {
        this.venteRepository = venteRepository;
        this.produitRepository = produitRepository;
        this.venteMapper = venteMapper;
    }

    public VenteDto save(VenteDto venteDto) {
        log.info("Sauvegarde d'une vente pour le produit: {}", venteDto.getProduct().getRef());

        // Récupérer le produit
        Produit produit = produitRepository.findByRef(venteDto.getProduct().getRef())
                .orElseThrow(() -> new RuntimeException("Produit non trouvé"));

        // Vérifier le stock suffisant
        if (produit.getStock() < venteDto.getQuantity()) {
            log.error("Stock insuffisant. Stock disponible: {}, Quantité demandée: {}",
                    produit.getStock(), venteDto.getQuantity());
            throw new RuntimeException("Stock insuffisant pour cette vente");
        }

        // Mettre à jour le stock
        produit.setStock(produit.getStock() - venteDto.getQuantity());
        produitRepository.save(produit);

        // Sauvegarder la vente
        Vente vente = venteMapper.toEntity(venteDto);
        vente.setProduct(produit);
        vente = venteRepository.save(vente);

        log.info("Vente sauvegardée avec succès, ID: {}, Nouveau stock: {}", vente.getId(), produit.getStock());

        return venteMapper.toDto(vente);
    }

    public List<VenteDto> findAll() {
        log.info("Récupération de toutes les ventes");
        return venteMapper.toDtoList(venteRepository.findAll());
    }

    public Optional<VenteDto> findById(Long id) {
        log.info("Recherche de la vente avec l'ID: {}", id);
        return venteRepository.findById(id)
                .map(venteMapper::toDto);
    }

    public List<VenteDto> findByProductId(Long productId) {
        log.info("Recherche des ventes pour le produit ID: {}", productId);
        return venteMapper.toDtoList(venteRepository.findByProductId(productId));
    }

    public List<VenteDto> findByDateRange(Date startDate, Date endDate) {
        log.info("Recherche des ventes entre {} et {}", startDate, endDate);
        return venteMapper.toDtoList(venteRepository.findByDatePBetween(startDate, endDate));
    }

    public void delete(Long id) {
        log.info("Suppression de la vente avec l'ID: {}", id);
        venteRepository.deleteById(id);
    }
}