// ProduitService.java
package com.groupeisi.company.service;

import com.groupeisi.company.dto.ProduitDto;
import com.groupeisi.company.entities.Produit;
import com.groupeisi.company.dao.ProduitRepository;
import com.groupeisi.company.mapper.ProduitMapper;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
@Slf4j
public class ProduitService {

    private final ProduitRepository produitRepository;
    private final ProduitMapper produitMapper;

    public ProduitService(ProduitRepository produitRepository, ProduitMapper produitMapper) {
        this.produitRepository = produitRepository;
        this.produitMapper = produitMapper;
    }

    public ProduitDto save(ProduitDto produitDto) {
        log.info("Sauvegarde du produit: {}", produitDto.getRef());

        // Vérifier si la référence existe déjà
        Optional<Produit> existingProduit = produitRepository.findByRef(produitDto.getRef());
        if (existingProduit.isPresent()) {
            log.error("Un produit avec la référence {} existe déjà", produitDto.getRef());
            throw new RuntimeException("Un produit avec cette référence existe déjà");
        }

        Produit produit = produitMapper.toEntity(produitDto);
        produit = produitRepository.save(produit);
        log.info("Produit sauvegardé avec succès, ID: {}", produit.getId());

        return produitMapper.toDto(produit);
    }

    public List<ProduitDto> findAll() {
        log.info("Récupération de tous les produits");
        return produitMapper.toDtoList(produitRepository.findAll());
    }

    public Optional<ProduitDto> findById(Long id) {
        log.info("Recherche du produit avec l'ID: {}", id);
        return produitRepository.findById(id)
                .map(produitMapper::toDto);
    }

    public Optional<ProduitDto> findByRef(String ref) {
        log.info("Recherche du produit avec la référence: {}", ref);
        return produitRepository.findByRef(ref)
                .map(produitMapper::toDto);
    }

    public void delete(Long id) {
        log.info("Suppression du produit avec l'ID: {}", id);
        produitRepository.deleteById(id);
    }

    public ProduitDto update(Long id, ProduitDto produitDto) {
        log.info("Mise à jour du produit avec l'ID: {}", id);

        return produitRepository.findById(id)
                .map(existingProduit -> {
                    existingProduit.setName(produitDto.getName());
                    existingProduit.setStock(produitDto.getStock());
                    existingProduit = produitRepository.save(existingProduit);
                    return produitMapper.toDto(existingProduit);
                })
                .orElseThrow(() -> new RuntimeException("Produit non trouvé"));
    }
}