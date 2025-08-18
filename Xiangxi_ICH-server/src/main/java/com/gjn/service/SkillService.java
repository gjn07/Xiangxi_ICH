package com.gjn.service;

import com.gjn.pojo.Skill;
import com.gjn.pojo.PageBean;

public interface SkillService {
    //新增文章
    void add(Skill skill);

    //条件分页列表查询
    PageBean<Skill> list(Integer pageNum, Integer pageSize);
}
