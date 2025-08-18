package com.gjn.pojo;

import jakarta.validation.constraints.NotEmpty;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class Project {
    private Integer id;
    @NotEmpty
    private String name;
    @NotEmpty
    private String category;
    @NotEmpty
    private String level;
    @NotEmpty
    private String batch;
    private String number;
    @NotEmpty
    private String applicationUnit;
    private String description;
    private String image;
    @NotEmpty
    private LocalDateTime createTime;
    @NotEmpty
    private LocalDateTime updateTime;
}
