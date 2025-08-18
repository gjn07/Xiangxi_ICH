package com.gjn.service.impl;

import com.github.pagehelper.Page;
import com.github.pagehelper.PageHelper;
import com.gjn.mapper.SkillMapper;
import com.gjn.pojo.Skill;
import com.gjn.pojo.PageBean;
import com.gjn.service.SkillService;
import com.gjn.utils.ThreadLocalUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Service
public class SkillServiceImpl implements SkillService {

    @Autowired
    private SkillMapper skillMapper;

    @Override
    public void add(Skill skill) {
        //补充属性值
        skill.setCreateTime(LocalDateTime.now());
        skill.setUpdateTime(LocalDateTime.now());

        Map<String,Object> map = ThreadLocalUtil.get();

        skillMapper.add(skill);
    }

    @Override
    public PageBean<Skill> list(Integer pageNum, Integer pageSize) {
        //1.创建PageBean对象
        PageBean<Skill> pb = new PageBean<>();

        //2.开启分页查询 PageHelper
        PageHelper.startPage(pageNum,pageSize);

        //3.调用mapper
        Map<String,Object> map = ThreadLocalUtil.get();
        //Integer userId = (Integer) map.get("id");
        List<Skill> as = skillMapper.list();
        //Page中提供了方法,可以获取PageHelper分页查询后 得到的总记录条数和当前页数据
        Page<Skill> p = (Page<Skill>) as;

        //把数据填充到PageBean对象中
        pb.setTotal(p.getTotal());
        pb.setItems(p.getResult());
        return pb;
    }
}
