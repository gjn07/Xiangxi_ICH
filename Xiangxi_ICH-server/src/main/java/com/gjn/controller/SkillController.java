package com.gjn.controller;

import com.gjn.pojo.Skill;
import com.gjn.pojo.PageBean;
import com.gjn.pojo.Result;
import com.gjn.service.SkillService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/skill")
public class SkillController {

    @Autowired
    private SkillService skillService;

    @PostMapping
    public Result add(@RequestBody @Validated Skill skill) {
        skillService.add(skill);
        return Result.success();
    }

    @GetMapping
    public Result<PageBean<Skill>> list(Integer pageNum, Integer pageSize) {
        PageBean<Skill> pb = skillService.list(pageNum, pageSize);
        return Result.success(pb);
    }
}
