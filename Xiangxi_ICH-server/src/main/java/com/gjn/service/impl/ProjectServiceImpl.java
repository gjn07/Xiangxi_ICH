package com.gjn.service.impl;

import com.github.pagehelper.Page;
import com.github.pagehelper.PageHelper;
import com.gjn.mapper.ProjectMapper;
import com.gjn.pojo.PageBean;
import com.gjn.pojo.Project;
import com.gjn.pojo.Skill;
import com.gjn.service.ProjectService;
import com.gjn.utils.ThreadLocalUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class ProjectServiceImpl implements ProjectService {

    @Autowired
    private ProjectMapper projectMapper;

    //条件分页列表查询
    public PageBean<Project> list(Integer pageNum, Integer pageSize) {
        //1.创建PageBean对象
        PageBean<Project> pb = new PageBean<>();

        //2.开启分页查询 PageHelper
        PageHelper.startPage(pageNum,pageSize);

        //3.调用mapper
        Map<String,Object> map = ThreadLocalUtil.get();
        //Integer userId = (Integer) map.get("id");
        List<Project> as = projectMapper.list();
        //Page中提供了方法,可以获取PageHelper分页查询后 得到的总记录条数和当前页数据
        Page<Project> p = (Page<Project>) as;

        //把数据填充到PageBean对象中
        pb.setTotal(p.getTotal());
        pb.setItems(p.getResult());
        return pb;
    }
}
