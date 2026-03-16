// ProduitRepository.java
package com.groupeisi.company.dao;

import com.groupeisi.company.entities.Produit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface ProduitRepository extends JpaRepository<Produit, Long> {
    Optional<Produit> findByRef(String ref);
}