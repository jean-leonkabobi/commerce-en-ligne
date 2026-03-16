// ProduitMapper.java
package com.groupeisi.company.mapper;

import com.groupeisi.company.dto.ProduitDto;
import com.groupeisi.company.entities.Produit;
import org.mapstruct.Mapper;
import org.mapstruct.factory.Mappers;
import java.util.List;

@Mapper(componentModel = "spring")
public interface ProduitMapper {
    ProduitMapper INSTANCE = Mappers.getMapper(ProduitMapper.class);

    Produit toEntity(ProduitDto produitDto);
    ProduitDto toDto(Produit produit);
    List<ProduitDto> toDtoList(List<Produit> produits);
    List<Produit> toEntityList(List<ProduitDto> produitDtos);
}