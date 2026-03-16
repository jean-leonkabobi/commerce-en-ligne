// VenteMapper.java
package com.groupeisi.company.mapper;

import com.groupeisi.company.dto.VenteDto;
import com.groupeisi.company.entities.Vente;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.factory.Mappers;
import java.util.List;

@Mapper(componentModel = "spring", uses = {ProduitMapper.class})
public interface VenteMapper {
    VenteMapper INSTANCE = Mappers.getMapper(VenteMapper.class);

    @Mapping(source = "product", target = "product")
    Vente toEntity(VenteDto venteDto);

    @Mapping(source = "product", target = "product")
    VenteDto toDto(Vente vente);

    List<VenteDto> toDtoList(List<Vente> ventes);
    List<Vente> toEntityList(List<VenteDto> venteDtos);
}