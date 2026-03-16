// VenteRepository.java
package com.groupeisi.company.dao;

import com.groupeisi.company.entities.Vente;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Date;
import java.util.List;

@Repository
public interface VenteRepository extends JpaRepository<Vente, Long> {
    List<Vente> findByDatePBetween(Date startDate, Date endDate);
    List<Vente> findByProductId(Long productId);
}