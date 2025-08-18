package com.gjn.service;

import com.gjn.pojo.PageBean;
import com.gjn.pojo.Project;

public interface ProjectService {

    //条件分页列表查询
    PageBean<Project> list(Integer pageNum, Integer pageSize);
}
