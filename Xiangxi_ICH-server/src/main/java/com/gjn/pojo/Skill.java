package com.gjn.pojo;

import jakarta.validation.constraints.NotEmpty;
import lombok.Data;

import java.time.LocalDateTime;
@Data
public class Skill {
    private Integer id;//主键ID
    @NotEmpty
    private String title;//文章标题
    @NotEmpty
    private String content;//文章内容
    @NotEmpty
    private LocalDateTime createTime;//创建时间
    @NotEmpty
    private LocalDateTime updateTime;//更新时间
}
