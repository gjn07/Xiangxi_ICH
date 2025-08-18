package com.gjn.pojo;

import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;

public class Comment {
    @NotNull
    private Integer id;
    @NotNull
    private Integer userId;
    @NotNull
    private Integer workId;
    @NotNull
    private Integer parentId;
    @NotNull
    private String content;
    @NotNull
    private LocalDateTime createTime;
    @NotNull
    private LocalDateTime updateTime;
}
