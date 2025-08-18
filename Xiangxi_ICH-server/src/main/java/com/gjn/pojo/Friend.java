package com.gjn.pojo;

import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;

public class Friend {
    @NotNull
    private Integer id;
    @NotNull
    private Integer userId;
    @NotNull
    private Integer friendId;
    @NotNull
    private Integer status;
    @NotNull
    private LocalDateTime applyTime;
    @NotNull
    private LocalDateTime approveTime;
}
