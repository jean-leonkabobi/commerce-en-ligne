// VenteDto.java
package com.groupeisi.company.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.Date;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class VenteDto {
    private Long id;

    @NotNull(message = "La date est obligatoire")
    private Date dateP;

    @NotNull(message = "La quantité est obligatoire")
    @Positive(message = "La quantité doit être positive")
    private Double quantity;

    @NotNull(message = "Le produit est obligatoire")
    private ProduitDto product;
}