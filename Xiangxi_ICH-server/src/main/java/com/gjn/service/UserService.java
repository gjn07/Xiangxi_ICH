package com.gjn.service;

import com.gjn.pojo.User;

public interface UserService {
    //根据用户名查询用户
    User findByUserName(String username);

    //根据id查询用户
    User findByUserId(Integer id);

    //注册
    void register(String username, String password);

    //更新
    void update(User user);

    //更新头像
    void updateAvatar(String avatarUrl);

    //更新密码
    void updatePwd(String newPwd);
}
