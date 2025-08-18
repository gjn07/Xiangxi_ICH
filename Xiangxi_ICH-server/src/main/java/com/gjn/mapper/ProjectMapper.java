package com.gjn.mapper;

import com.gjn.pojo.Project;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;

import java.util.List;

@Mapper
public interface ProjectMapper {

    @Select("SELECT * FROM project")
    List<Project> list();
}
