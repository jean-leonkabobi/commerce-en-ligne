// AchatRepository.java
package com.groupeisi.company.dao;

import com.groupeisi.company.entities.Achat;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Date;
import java.util.List;

@Repository
public interface AchatRepository extends JpaRepository<Achat, Long> {
    List<Achat> findByDatePBetween(Date startDate, Date endDate);
    List<Achat> findByProductId(Long productId);
}