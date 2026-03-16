// AchatService.java
package com.groupeisi.company.service;

import com.groupeisi.company.dto.AchatDto;
import com.groupeisi.company.entities.Achat;
import com.groupeisi.company.entities.Produit;
import com.groupeisi.company.dao.AchatRepository;
import com.groupeisi.company.dao.ProduitRepository;
import com.groupeisi.company.mapper.AchatMapper;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.Date;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
@Slf4j
public class AchatService {

    private final AchatRepository achatRepository;
    private final ProduitRepository produitRepository;
    private final AchatMapper achatMapper;

    public AchatService(AchatRepository achatRepository,
                        ProduitRepository produitRepository,
                        AchatMapper achatMapper) {
        this.achatRepository = achatRepository;
        this.produitRepository = produitRepository;
        this.achatMapper = achatMapper;
    }

    public AchatDto save(AchatDto achatDto) {
        log.info("Sauvegarde d'un achat pour le produit: {}", achatDto.getProduct().getRef());

        // Récupérer le produit
        Produit produit = produitRepository.findByRef(achatDto.getProduct().getRef())
                .orElseThrow(() -> new RuntimeException("Produit non trouvé"));

        // Mettre à jour le stock
        produit.setStock(produit.getStock() + achatDto.getQuantity());
        produitRepository.save(produit);

        // Sauvegarder l'achat
        Achat achat = achatMapper.toEntity(achatDto);
        achat.setProduct(produit);
        achat = achatRepository.save(achat);

        log.info("Achat sauvegardé avec succès, ID: {}, Nouveau stock: {}", achat.getId(), produit.getStock());

        return achatMapper.toDto(achat);
    }

    public List<AchatDto> findAll() {
        log.info("Récupération de tous les achats");
        return achatMapper.toDtoList(achatRepository.findAll());
    }

    public Optional<AchatDto> findById(Long id) {
        log.info("Recherche de l'achat avec l'ID: {}", id);
        return achatRepository.findById(id)
                .map(achatMapper::toDto);
    }

    public List<AchatDto> findByProductId(Long productId) {
        log.info("Recherche des achats pour le produit ID: {}", productId);
        return achatMapper.toDtoList(achatRepository.findByProductId(productId));
    }

    public List<AchatDto> findByDateRange(Date startDate, Date endDate) {
        log.info("Recherche des achats entre {} et {}", startDate, endDate);
        return achatMapper.toDtoList(achatRepository.findByDatePBetween(startDate, endDate));
    }

    public void delete(Long id) {
        log.info("Suppression de l'achat avec l'ID: {}", id);
        achatRepository.deleteById(id);
    }
}