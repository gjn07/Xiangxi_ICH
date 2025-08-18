package com.gjn.controller;

import com.gjn.pojo.PageBean;
import com.gjn.pojo.Project;
import com.gjn.pojo.Result;
import com.gjn.pojo.Skill;
import com.gjn.service.ProjectService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/project")
public class ProjectController {

    @Autowired
    private ProjectService projectService;

    @GetMapping
    public Result<PageBean<Project>> list(Integer pageNum, Integer pageSize) {
        PageBean<Project> pb = projectService.list(pageNum, pageSize);
        return Result.success(pb);
    }
}
