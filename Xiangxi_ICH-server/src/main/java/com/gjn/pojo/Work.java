package com.gjn.pojo;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class Work {
    @NotNull
    private Integer id;
    @NotNull
    private Integer userId;
    @NotNull
    private String content;
    private String image;
    private Integer isSelected;
    private LocalDateTime selectedTime;
    private Integer viewCount;
    @NotNull
    private LocalDateTime createTime;
    @NotNull
    private LocalDateTime updateTime;


}
