// AchatMapper.java
package com.groupeisi.company.mapper;

import com.groupeisi.company.dto.AchatDto;
import com.groupeisi.company.entities.Achat;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.factory.Mappers;
import java.util.List;

@Mapper(componentModel = "spring", uses = {ProduitMapper.class})
public interface AchatMapper {
    AchatMapper INSTANCE = Mappers.getMapper(AchatMapper.class);

    @Mapping(source = "product", target = "product")
    Achat toEntity(AchatDto achatDto);

    @Mapping(source = "product", target = "product")
    AchatDto toDto(Achat achat);

    List<AchatDto> toDtoList(List<Achat> achats);
    List<Achat> toEntityList(List<AchatDto> achatDtos);
}