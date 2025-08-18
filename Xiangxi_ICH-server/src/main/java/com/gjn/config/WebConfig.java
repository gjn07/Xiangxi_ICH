package com.gjn.config;

import com.gjn.interceptors.LoginInterceptor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Autowired
    private LoginInterceptor loginInterceptor;

    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        //不拦截接口
        registry.addInterceptor(loginInterceptor).excludePathPatterns("/user/login","/user/register","/project","/skill","/work-images/**");
    }

    // 2. 新增：配置静态资源映射（关键步骤）
    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // 规则：访问 "/work-images/**" 时，映射到本地 "D:/DataBase/work/" 目录
        registry.addResourceHandler("/work-images/**")
                .addResourceLocations("file:D:/DataBase/work/"); // 注意前缀"file:"，表示本地文件系统
    }
}
