/*
SQLyog Ultimate v13.1.1 (64 bit)
MySQL - 8.0.34 : Database - xiangxi_ich
*********************************************************************
*/

/*!40101 SET NAMES utf8 */;

/*!40101 SET SQL_MODE=''*/;

/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;
CREATE DATABASE /*!32312 IF NOT EXISTS*/`xiangxi_ich` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;

USE `xiangxi_ich`;

/*Table structure for table `chat` */

DROP TABLE IF EXISTS `chat`;

CREATE TABLE `chat` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '消息ID',
  `sender_id` bigint NOT NULL COMMENT '发送者ID',
  `receiver_id` bigint NOT NULL COMMENT '接收者ID',
  `content` varchar(1000) NOT NULL COMMENT '消息内容',
  `is_read` tinyint NOT NULL DEFAULT '0' COMMENT '是否已读（0-未读，1-已读）',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '发送时间',
  PRIMARY KEY (`id`),
  KEY `idx_sender_receiver` (`sender_id`,`receiver_id`,`create_time`) COMMENT '发送者-接收者-时间索引',
  KEY `idx_receiver` (`receiver_id`) COMMENT '接收者ID索引',
  CONSTRAINT `fk_chat_receiver` FOREIGN KEY (`receiver_id`) REFERENCES `user` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_chat_sender` FOREIGN KEY (`sender_id`) REFERENCES `user` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='聊天记录表';

/*Data for the table `chat` */

/*Table structure for table `comment` */

DROP TABLE IF EXISTS `comment`;

CREATE TABLE `comment` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '评论ID',
  `user_id` bigint NOT NULL COMMENT '评论用户ID',
  `work_id` bigint NOT NULL COMMENT '被评论作品ID',
  `parent_id` bigint DEFAULT NULL COMMENT '父评论ID（回复时使用）',
  `content` varchar(500) NOT NULL COMMENT '评论内容',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '评论时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`) COMMENT '用户ID索引',
  KEY `idx_work_id` (`work_id`) COMMENT '作品ID索引',
  KEY `idx_parent_id` (`parent_id`) COMMENT '父评论ID索引',
  CONSTRAINT `fk_comment_parent` FOREIGN KEY (`parent_id`) REFERENCES `comment` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_comment_user` FOREIGN KEY (`user_id`) REFERENCES `user` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_comment_work` FOREIGN KEY (`work_id`) REFERENCES `work` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='评论表';

/*Data for the table `comment` */

/*Table structure for table `friend` */

DROP TABLE IF EXISTS `friend`;

CREATE TABLE `friend` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '关系ID',
  `user_id` bigint NOT NULL COMMENT '发起方用户ID',
  `friend_id` bigint NOT NULL COMMENT '被添加方用户ID',
  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态（0-申请中，1-已通过，2-已拒绝）',
  `apply_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '申请时间',
  `approve_time` datetime DEFAULT NULL COMMENT '同意时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_user_friend` (`user_id`,`friend_id`) COMMENT '用户-好友唯一索引（防止重复申请）',
  KEY `idx_friend_id` (`friend_id`) COMMENT '被添加方用户ID索引',
  CONSTRAINT `fk_friend_target` FOREIGN KEY (`friend_id`) REFERENCES `user` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_friend_user` FOREIGN KEY (`user_id`) REFERENCES `user` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='好友关系表';

/*Data for the table `friend` */

/*Table structure for table `like` */

DROP TABLE IF EXISTS `like`;

CREATE TABLE `like` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '点赞ID',
  `user_id` bigint NOT NULL COMMENT '点赞用户ID',
  `work_id` bigint NOT NULL COMMENT '被点赞作品ID',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '点赞时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_user_work` (`user_id`,`work_id`) COMMENT '用户-作品唯一索引（防止重复点赞）',
  KEY `idx_work_id` (`work_id`) COMMENT '作品ID索引',
  CONSTRAINT `fk_like_user` FOREIGN KEY (`user_id`) REFERENCES `user` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_like_work` FOREIGN KEY (`work_id`) REFERENCES `work` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='点赞表';

/*Data for the table `like` */

/*Table structure for table `project` */

DROP TABLE IF EXISTS `project`;

CREATE TABLE `project` (
  `id` int NOT NULL AUTO_INCREMENT COMMENT '项目唯一ID',
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '项目名称',
  `category` varchar(100) NOT NULL COMMENT '项目类别（如：科技、教育、文化等）',
  `level` varchar(50) NOT NULL COMMENT '项目级别（如：国家级、省级、市级等）',
  `batch` varchar(50) NOT NULL COMMENT '项目批次（如：2023年第一批、2024年第二批等）',
  `number` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci DEFAULT NULL COMMENT '项目编号（唯一标识）',
  `application_unit` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '申报单位',
  `description` text COMMENT '项目简介（可存储较长文本）',
  `image` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci COMMENT '图片资料（存储图片URL，多个用逗号分隔）',
  `create_time` datetime DEFAULT CURRENT_TIMESTAMP COMMENT '记录创建时间',
  `update_time` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '记录更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `project_number` (`number`),
  KEY `idx_category` (`category`),
  KEY `idx_level` (`level`),
  KEY `idx_application_unit` (`application_unit`)
) ENGINE=InnoDB AUTO_INCREMENT=134 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='项目信息表';

/*Data for the table `project` */

insert  into `project`(`id`,`name`,`category`,`level`,`batch`,`number`,`application_unit`,`description`,`image`,`create_time`,`update_time`) values 
(1,'苗族古歌','民间文学','国家级','第一批（2006）','I-3','花垣县','苗族古歌被誉为苗族的“百科全书”。它起源于原始社会末期，由苗族先民在迁徙与生产生活中创造，融合盘瓠神话、蚩尤传说等地域元素。其内容涵盖民族迁徙、伦理规范等。艺术上以五言句式为主，穿插三言、七言，押苗语声调形成独特韵律，多在鼓社祭、婚丧嫁娶等场合由歌师主唱，包含“歌骨”“歌花”“套句”结构与问答式对唱技巧。','https://img2.baidu.com/it/u=3713448470,1761588652&fm=253','2025-08-13 02:23:55','2025-08-13 17:23:30'),
(2,'湘西苗族鼓舞','传统舞蹈','国家级','第一批（2006）','Ⅲ-25','吉首市','其起源可追溯至汉代以前的苗族祭祀活动，相传苗族迁徙至湘西，鼓声用于驱赶野兽，逐渐演变为乐器，广泛用于祭祀祈福、盛大节日及喜庆场合。湘西苗族鼓舞融合音乐、舞蹈、表演等艺术形式。其类型丰富多样，有花鼓、武术鼓、四方鼓等，鼓舞的基本步伐包括三步、小踢腿步、滚翻身法、踩三角走三步，动作从模仿梳妆、插秧等日常生产生活，到融入舞蹈元素，愈发丰富且具艺术性。','https://img2.baidu.com/it/u=3713448470,1761588652&fm=253','2025-08-13 17:13:22','2025-08-13 17:23:38'),
(3,'土家族摆手舞','传统舞蹈','国家级','第一批（2006）','Ⅲ-17','永顺县、古丈县','摆手舞土家语称为“舍巴”，分为大摆手和小摆手两种形式，舞蹈动作以顺拐、屈膝、下沉、颤动为特点，模拟农耕（如“撒种”“插秧”）、狩猎（如“赶猴子”“拖野鸡尾巴”）等场景，风格粗犷豪迈，被誉为“东方迪斯科”。伴奏乐器以锣鼓为主，曲调随舞蹈内容变化，极具节奏感。','https://img2.baidu.com/it/u=3713448470,1761588652&fm=253','2025-08-13 17:13:22','2025-08-13 17:23:38'),
(4,'苗族银饰锻制技艺','传统技艺','国家级','第一批（2006）','Ⅷ-40','凤凰县','这项技艺以纯手工锻造闻名，需经过铸炼、捶打、拉丝、编结、錾刻、焊接、洗涤等30余道复杂工序，制作出精美绝伦的银饰，涵盖头饰、颈饰、手饰、腰饰等各类装饰品。湘西州凤凰县的苗族银饰尤为著名，其银匠村世代传承这一技艺，以精细錾刻、灵动编丝为特色，纹样多取材于苗族神话、自然生灵，承载着苗族迁徙历史与信仰文化。','https://img2.baidu.com/it/u=3713448470,1761588652&fm=253','2025-08-13 17:13:22','2025-08-13 17:23:38'),
(5,'土家族织锦技艺','传统技艺','国家级','第一批（2006）','Ⅷ-18','龙山县','该技艺起源于古代巴人时期，距今已有1500多年历史，最早可追溯至先秦时期的“賨布”。土家织锦采用通经断纬、反面挑织的古老工艺，在纯木质腰式斜织机上手工完成，需经过纺捻线、染色、牵线、装筘、织布等12道复杂工序。其核心品种“西兰卡普”以红、蓝、黑棉线为经线，五彩丝线为纬线，织造出四十八勾、岩墙花、椅子花等200多种传统纹样，涵盖动物、植物、几何、神话等题材，被誉为“无字的民族史诗”。在土家族文化中，织锦不仅是婚嫁必备的嫁妆，更贯穿人生礼仪。','https://img2.baidu.com/it/u=3713448470,1761588652&fm=253','2025-08-13 17:13:22','2025-08-14 18:54:44'),
(6,'踏虎凿花（剪纸）','传统美术','国家级','第一批扩展（2008）','Ⅶ-16','泸溪县','起源于清代乾隆年间，最初用于苗族服饰刺绣底样和祭祀装饰，采用刻刀“凿刻”而非剪刀剪裁。踏虎凿花的独特之处在于其精细的刀工和多层凿刻技艺，一次可凿刻30层纸张，线条流畅细腻，纹样繁复精巧，涵盖花卉、鸟兽、神话传说等题材，如“凤穿牡丹”“鹭鸶采莲”等，寓意吉祥美好。其工艺流程包括画稿、固定、凿刻、装裱，采用阴刻、阳刻、混刻等技法。','https://img2.baidu.com/it/u=3713448470,1761588652&fm=253','2025-08-13 17:13:22','2025-08-14 18:54:45'),
(7,'湘西苗绣','传统美术','国家级','第一批扩展（2008）','Ⅶ-22','花垣县','起源于远古濮人的雕题纹身，后演变为布上艺术，距今已有4000多年历史，。湘西苗绣以红黑对比为基调，辅以五色搭配，采用绣、插、捆、洒、点、挑、串、边等20多种针法，纹样涵盖蝴蝶、龙凤等图腾，既记录苗族迁徙历史，又寄托对自然的崇拜。工艺上既有随手绣的自由创作，也有剪贴绣的严谨传承。','https://img2.baidu.com/it/u=3713448470,1761588652&fm=253','2025-08-13 17:13:22','2025-08-14 18:54:46'),
(8,'土家族吊脚楼营造技艺','传统技艺','国家级','第三批（2010）','Ⅷ-188','永顺县','其历史可追溯至春秋战国，受荆楚文化影响逐渐发展，在明清达高峰。吊脚楼多为木质结构，属干栏式建筑，飞檐翘角，装饰有万字格、双凤朝阳等吉祥图案，美观又实用。其营造工序繁杂，包括备料、加工、排扇、上梁等，全部采用榫卯结构，不用铁钉。','https://img2.baidu.com/it/u=3713448470,1761588652&fm=253','2025-08-13 17:13:22','2025-08-14 18:54:47'),
(9,'苗族四月八','民俗','国家级','第三批（2010）','Ⅹ-128','吉首市','节日以女性为核心，彰显苗族崇尚女性的独特文化，主要活动包括祭祀先祖、吃黑饭、舂糍粑、耍龙舞狮、对山歌、跳傩舞等，兼具祭祀、饮食、歌舞、婚俗等多重文化内涵。节日期间使用的乐器如芦笙、铜锣、蛇皮琴等均由苗族群众就地取材制作，同时伴有傩面具、五彩狮等特色道具。','https://img2.baidu.com/it/u=3713448470,1761588652&fm=253','2025-08-13 17:13:22','2025-08-14 18:54:47'),
(10,'凤凰县蜡染技艺','传统技艺','省级','第三批（2010）',NULL,'凤凰县','蜡染以蜂蜡为防染剂，用铜刀蘸蜡在白布上绘制图案，再浸入蓝靛染缸反复染色，最终形成蓝底白花的独特纹样，其中自然龟裂形成的“冰裂纹”被誉为蜡染的灵魂，具有不可复制的艺术效果。凤凰蜡染分为苗族和土家族两大流派：苗族蜡染风格素雅，以冷色调为主，纹样古朴自然；土家族蜡染则注 重构图与配色，风格热烈鲜明。','https://img2.baidu.com/it/u=3713448470,1761588652&fm=253','2025-08-13 17:13:22','2025-08-14 18:54:49'),
(11,'凤凰纸扎','传统美术','省级','第三批（2010）',NULL,'凤凰县','凰纸扎以竹篾、木棍为骨架，糊以皮纸并施以彩绘，制作出人物、动物、花鸟等形象。纸扎作品按用途可分为龙灯水族、狮子走兽、人物神像等七大系列，广泛应用于节庆、祭祀及民俗活动。凤凰纸扎不仅与当地风俗紧密相连，承载着土家、苗族神话传说。','https://img2.baidu.com/it/u=3713448470,1761588652&fm=253','2025-08-13 17:13:22','2025-08-14 18:54:51'),
(12,'竹编技艺','传统技艺','省级','第二批（2009）',NULL,'保靖县','湘西竹编制作技艺历史久远，乾隆、同治年间的《永顺县志》中就有相关记载，可见其历史悠久。湘西竹编工具包括小锯子、篾刀等。其工艺流程严谨，需先根据竹器用途选材，采伐后削平竹节、剖开竹子、剖成细篾，剖篾是关键基本功，之后刮去表层并使篾条大小均匀。以前染色用植物果汁，侵染阴干后便可编织。传统竹编产品有箩筐、簸箕等。它承载着土家族的民俗民情，是人民智慧结晶，工艺独特，难以被机器替代。','https://img2.baidu.com/it/u=3713448470,1761588652&fm=253','2025-08-13 17:13:22','2025-08-14 18:54:52'),
(13,'湘西苗族服饰绘画','传统美术','省级','第二批（2009）',NULL,'保靖县','蜡起源于远古祭祀神像、蜡旗，脱胎于苗族刺绣，最初作为刺绣图样稿，后发展为独立画种，以保靖县水田河镇白合村的最为著名。苗画图案丰富，有龙凤麒麟、花鸟鱼虫等，多寓意喜庆吉祥、人寿年丰。绘制分起稿、描线、扑面、染色四步，图案有枝纹、坨纹等五种形式。其风格古朴原始又热情浪漫，承载着苗族历史文化，极具艺术价值。','https://img2.baidu.com/it/u=3713448470,1761588652&fm=253','2025-08-13 17:13:22','2025-08-14 18:57:05'),
(14,'木雕（湘西木雕）','传统美术','省级','第二批（2009）',NULL,'永顺县','湘西木雕历史悠久，初成于商周，发展于唐宋，在明清盛行。它与湘西独特的自然、民俗及文化氛围紧密相连，雕刻艺术融合了苗族象形、对称的传统审美与汉族文化元素。在布局上讲究对称，造型粗犷豪放，注重实用。其雕刻技法多样，圆雕、浮雕、通雕等已相当成熟，广泛用于房屋构件、家具、神像等。','https://img2.baidu.com/it/u=3713448470,1761588652&fm=253','2025-08-13 17:13:22','2025-08-14 18:57:06'),
(15,'湘西苗族挑花','传统美术','省级','第二批（2009）',NULL,'泸溪县','俗称“数纱”，主要分布于良家潭、浦市等周边乡镇。它以当地苗族妇女自纺自织、经纬清晰的“家织布”为面料，与普通刺绣不同，所有走针皆在布料表面。制作时从图案中心起针，数三根纱下一针，直至图案毕现，最后一针回至起点，过程严谨，不容数错纱线。挑花工艺无现成花样，全凭苗家妇女心中构思。常见图案有双凤朝阳、蝴蝶戏花等六十余种，皆用蓝线或青线挑绣，线条清晰雅致。','https://img2.baidu.com/it/u=3713448470,1761588652&fm=253','2025-08-13 17:13:22','2025-08-14 18:57:42'),
(16,'挑花（土家族挑花）','传统美术','省级','第四批（2016）',NULL,'永顺县','土家族挑花至今已有超 1000 年历史。它在直纹平布上，依布纹经纬十字交点，用与底布色相反的线挑成图案 。针法以十字针为主，配直针、空针等。按色彩分素挑与彩挑，素挑用白线挑在蓝布或黑线挑在白布上，彩挑则用彩色丝线在绸缎上创作。','https://img2.baidu.com/it/u=3713448470,1761588652&fm=253','2025-08-13 17:13:22','2025-08-14 18:58:02'),
(17,'土家族山歌','民间文学','省级','第一批（2006）',NULL,'保靖县','土家族无文字，便以歌抒情、传情、娱乐、言志，口传心授至今，形成凡事必歌风俗。山歌类型多样，有劳动、生活、情歌等。歌词通俗易懂、形象深刻又妙趣横生，像情歌含蓄如蜜 。声腔分高腔、平腔，句式有四句头、五句子等 。演唱形式包括独唱、对唱、齐唱，常以“哎呀佐”等衬词增强表现力。','https://img2.baidu.com/it/u=3713448470,1761588652&fm=253','2025-08-13 17:13:22','2025-08-14 18:58:04'),
(18,'苗族武术','杂技与竞技','省级','第一批（2006）',NULL,'花垣县','其风格气势刚烈，步法稳健，搏斗时脚踩“品”字桩，以变求胜。内容分徒手和器械两类，徒手的苗拳属南拳范畴，演练节奏慢，动作朴实，注重上肢运动与下肢稳固，腿法“腿不过膝”。器械涵盖硬、软器械及暗器。苗族武术极为重视武德教育，习武者大多知礼重义。','https://img2.baidu.com/it/u=3713448470,1761588652&fm=253','2025-08-13 17:13:22','2025-08-14 18:58:06'),
(19,'苗族蜡染技艺','传统技艺','州级','第九批',NULL,'花垣县','湘西苗族蜡染以土布为载体，多采用家织的土棉布，通过点蜡或画蜡，以蓝靛草染色，形成蓝底白花图案。图案多取自自然景观、神话传说等，蕴含着苗族人民对祖先的敬仰与对生活的热爱。其制作工序复杂，包括蜡画、染色、去蜡等步骤。','https://img2.baidu.com/it/u=3713448470,1761588652&fm=253','2025-08-13 17:13:22','2025-08-14 18:58:08'),
(20,'黄金古茶制作技艺','传统技艺','州级','第七批',NULL,'保靖县','源于保靖县吕洞山镇黄金村，当地现存7片古茶园与2057株明清古茶树。其传统制作分杀青、揉捻、焙干等步骤：杀青时，100°C 铁锅倒入鲜叶翻炒4 - 5分钟，散热后揉搓；接着锅温降至60 - 70°C二次杀青，翻炒5 - 6分钟再揉搓；最后在60°C以下锅内焙干，全程靠看、摸、闻把控，约50分钟完成。以此技艺制成的黄金茶，氨基酸、茶多酚等含量高，口感“香、绿、爽、浓”。','https://img2.baidu.com/it/u=3713448470,1761588652&fm=253','2025-08-13 17:13:22','2025-08-14 18:58:10'),
(21,'湘西土陶制作技艺','传统技艺','州级','第四批',NULL,'龙山县','其历史可追溯至新石器时代，龙山、永顺等地均有分布。龙山陶矿资源丰富，明清时土陶颇具盛名。其制作工序原始，先选当地软性无杂质、黏性好的泥土，碾粉过筛成熟料，加水揉均后，工匠在转盘上靠手感与经验，双手掐出碗、坛、缸等不同造型坯子。坯子成型后放木板晾干，再装窑烧制，一般烧24小时即成。','https://img2.baidu.com/it/u=3713448470,1761588652&fm=253','2025-08-13 17:13:22','2025-08-14 18:58:11'),
(22,'酉水船歌','传统音乐','州级','第二批',NULL,'保靖县','酉水船歌是酉水船工在拉纤、摇橹等劳作中产生的劳动号子，最早可追溯至土家族创世传说。其传唱以保靖县河段最为流行，形式古老、内容完备。船歌品类超50个，有橹号子、桨号子、纤号子等。歌词超4000句、3万多字，记录着河道险滩、码头、风景、人情，以及船工的爱恨情仇、传说信仰等。演唱形式多样，有独唱、对唱、齐唱，旋律委婉、凄美甚至悲壮。','https://img2.baidu.com/it/u=3713448470,1761588652&fm=253','2025-08-13 17:13:22','2025-08-14 18:58:12'),
(23,'苗族猴儿鼓','传统体育','州级','第三批',NULL,'花垣县','源于猴子偷供果碰响更鼓的传说，由此衍生出“碰鼓—惊鼓—试鼓—戏鼓—嬉鼓” 的表演形式。其打法分槌鼓舞和拳鼓舞，槌鼓舞多为女子表演，拳鼓舞专属男子。表演时，男子模仿猴子形态，动作敏捷、姿态活泼，有倒爬树、偷逃、抓痒等动作，尽显滑稽可爱；女子则双手伸缩敏捷，体态轻快柔美。动作不仅模拟猴子习性，还融入如整地耕田、收割打谷等生产生活场景。','https://img2.baidu.com/it/u=3713448470,1761588652&fm=253','2025-08-13 17:13:22','2025-08-14 18:58:13');

/*Table structure for table `skill` */

DROP TABLE IF EXISTS `skill`;

CREATE TABLE `skill` (
  `id` int NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `content` text NOT NULL,
  `create_time` datetime DEFAULT CURRENT_TIMESTAMP,
  `update_time` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

/*Data for the table `skill` */

insert  into `skill`(`id`,`title`,`content`,`create_time`,`update_time`) values 
(1,'蓝印花布印染技艺','湘西地区蓝印花布的盛行与湘西人民意识中的“尚蓝情结”有关。湘西凤凰县蓝印花布是采用纯天然植物提炼的靛蓝染料和最古老的镂空花版印染工艺制作而成，其技艺流程复杂，包含裱纸、描稿、刻版、上油、调料、刮浆、入染、晾晒、淌洗、卷布、碾布等过程。种类有纯蓝花布印染和彩蓝花布印染两种。前者布面素净，无花纹图案，一般用于衣服、头帕的布料；后者花纹图案丰富，构思精巧，品质高贵上乘，一 般用于被面、垫单、帐檐、巴裙、围腰、门帘、桌布、围布等，是艺术欣赏、收藏及研究的佳品。2008年6月被列入第二批国家级非物质文化遗产项目名录。','2025-08-13 01:52:53','2025-08-13 01:52:53'),
(2,'踏虎凿花（剪纸）','踏虎凿花，素有“艺苑奇葩，民族瑰宝”之美誉。凿花历史悠久，它源于剪纸，精于剪纸，是由原有的刀剪改为刀刻（即凿），因而延伸和弥补了剪纸不能细加工的局限。  \r\n踏虎凿花是泸溪县合水镇踏虎村特有的民间传统手工艺。源于苗族服饰的纹样蓝本，花样繁多、品种齐全，是一种“不用剪刀的剪纸艺术”。\r\n经过千百年的漫长发展过程，踏虎凿花形成了流畅、细腻、平和的独特风格。题材多以花草、鸟兽、鱼虫、傩面等传统吉祥图形为主，多表现在婚嫁、喜庆、服饰、祭祀等方面，是集观赏、收藏于一体的民族民间艺术瑰宝。踏虎凿花以其独特的民族特色，鲜明的艺术个性，精湛的工艺技巧饮誉国内外。它内涵丰富，形式多样，题材广泛，充分体现了自古至今苗族人民的精神追求和思想感情，是历代苗族人民集体智慧的结晶。\r\n2008年6月踏虎凿花被列为第二批国家级非物质文化遗产保护名录，同年，文化部授予泸溪县合水镇为“中国民间文化艺术之乡”的光荣称号。\r\n','2025-08-13 11:55:36','2025-08-13 11:55:36'),
(3,'苗绣','湘西苗绣是苗族人民世代相传的一种传统美术手工技艺，是我国苗族地区传统美术技艺百花园中的一朵奇葩。\r\n苗绣广泛流传于湘西土家族苗族自治州的花垣县、吉首市、凤凰县、保靖县、古丈县、泸溪县以及周边的贵州、重庆、湖北等地。\r\n湘西苗绣，是中国西南东部次方言苗语区苗绣的杰出代表。苗绣有着悠久的历史，早在唐代的史籍中就有苗族先民身穿装饰着花鸟图案服装的记载，以后的历代史籍中对于苗绣也多有著述。几乎每一个地区的苗族都使用刺绣，举凡服装、围裙、鞋帽、头帕、手帕、挎包、背被、荷包、钱包、枕顶、帐帘、门帘，无不成为精心绣饰的对象。\r\n由于历史的磨炼和地域差别，苗绣纹样绣法及板块不同，可分为秀丽、细萃、粗犷、素雅四大类。苗绣的针脚有自己独特的系统，即绣、插、捆、洒、点、挑、串、边八大类20多种。苗绣的传承在花垣有较好的成效，绣品在国内外亦有市场，已成该地区新的经济增长点。苗绣反映了苗族妇女卓越的创造能力和无穷的才思机智。它不仅装点着生活，而且承载着苗族的历史文化。在一幅幅斑斓绚丽的绣图背后，蕴含着许多有关苗族起源、迁徙历史、宗教信仰的信息，对研究苗族历史文化、艺术审美、科学技术、旅游开发、经济效益等都有着十分重要的价值。\r\n','2025-08-13 11:55:50','2025-08-13 11:55:50'),
(4,'苗画','苗画，起初只是作为苗族刺绣的花样稿，包括服饰、被面，床帘、门帘、堂帘、床檐、壁挂、佩饰等各个方面，其渊源与苗族绣花一样可追溯到苗族古老的纹身习俗。\r\n湘西苗画所表现的主题就是反映一种喜庆吉祥、人寿年丰的物象。梁氏家族创作的苗画以龙、凤、花、草、鱼、虾、虫、鸟、竹、木等作为主要的表现内容，再配以氏族图腾崇拜图案，把反映古老先民的部族迁徒与自然界的山川、河流、云彩、日月、人物、建筑以及传说中的仙人善神等很好的结合起来，采用写实与抽象，夸张与变形，自由与严谨相结合的表现手法，再融入自己内心世界和思想感情，使苗画既有古朴原始，又有热情奔放和浪漫的风格，达到了真善美的和谐统一，体现了古典艺术与现代艺术审美追求的结合，凸现出一种非常独特的审美价值，形成了独特的生存环境下的苗族独特的文化符号。\r\n','2025-08-13 11:56:04','2025-08-13 11:56:04'),
(5,'扎染','凤凰扎染技艺，是我县苗族、土家族多种民间印染工艺的一种。扎染手工艺术和其浸染工艺一样，首先都是选择原料、原料配方等方面下功夫。制作程序为设计、构图、绘画、绣扎、浸泡、浸染、起染、拆线、清洗、晾晒、整理作品、贴熨、装裱等工序方能制成，每道工序都必须严格认真，丝毫不能马虎，才能保证其成功。该项目于2016年被列入第三批省级非物质化遗产保护名录。\r\n扎染是一项传统古老的民间手工技艺，它的制作严谨精细，从其开始的准备工作到完成产品制作，前后要经过十多道工序方可完成。主要是设计图案、绘画草图、粘布结扎、提布下染、起布、晾干、搓洗、处理、收藏等程序。扎染工艺品是古老传统的工艺品，有很高的文化商品价值。是众多民族民间手工艺术的瑰宝，以它的精、奇、巧、妙、美而闻名中外，受到人们的青睐。\r\n','2025-08-13 11:56:15','2025-08-13 11:56:15'),
(6,'挑花','土家族挑花，俗称“挑纱”或“数纱”，是在湘西土家族地区长期广泛流传的一种传统民间手工艺，据《永顺县志》记载：“土司时代男女服饰就刺花边、刺花头帕、床单、被面、帐沿、门帘、桌布等”,由此可见土家族挑花技艺距今至少已有200多年历史。\r\n土家族挑花制品图案精美，色彩素雅，质地结实，美观耐用,具有浓郁的地方风格和民族特色，深受广大人民群众喜爱。土家妇女在直纹平布上，按照布纹的经纬十字交点，用与底色布颜色相反的丝线挑织成图案，挑花纹样由无数个“十”字单纹严密组合而成，用布为土家人自己纺纱织成的家织棉、麻布。土家族挑花无需在底布上画图，所有的图案纹样全在土家妇女的心里，常见的传统纹样有凤穿牡丹、双凤朝阳、双龙抢宝、石榴开花、麒麟送子、老鼠嫁女、划龙船、四十八勾、寿桃、蝴蝶、蝙蝠、葫芦等；各纹样造型截然不同，取材广泛，构思精巧，表现手法多变、高度夸张、高度程式化、几何化；描绘的对象有龙凤、花鸟、人兽、虫鱼、器具及少量的文字；反映内容包括土家风俗、故事传说等。挑花的种种构图，线条粗犷，简洁明快，细致大方，朴实典雅。挑花制品广泛运用于手帕、帐檐、童帽、抱蔸、口水荚、袖边、裤带、围腰、枕套等土家人民的日常生活用品。\r\n土家族挑花传统图案繁复多样，文化内涵丰富，通过一代代口心授，在长期的生活实践中留下了宝贵的土家族手工技艺遗产。体现了土家人对美好生活的执着追求，集中反映出土家族的图腾信仰与风土民俗，对探寻本民族文化基因具有重要价值。\r\n','2025-08-13 11:56:26','2025-08-13 11:56:26');

/*Table structure for table `user` */

DROP TABLE IF EXISTS `user`;

CREATE TABLE `user` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '用户ID',
  `username` varchar(50) NOT NULL COMMENT '用户名',
  `password` varchar(100) NOT NULL COMMENT '密码（加密存储）',
  `avatar` varchar(255) DEFAULT NULL COMMENT '头像URL',
  `intro` text COMMENT '个人简介',
  `role` tinyint NOT NULL DEFAULT '0' COMMENT '角色（0-普通用户，1-管理员）',
  `status` tinyint NOT NULL DEFAULT '0' COMMENT '状态（0-正常，1-禁用）',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_username` (`username`) COMMENT '用户名唯一索引'
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='用户表';

/*Data for the table `user` */

insert  into `user`(`id`,`username`,`password`,`avatar`,`intro`,`role`,`status`,`create_time`,`update_time`) values 
(2,'wangba','e10adc3949ba59abbe56e057f20f883e','https://pic1.zhimg.com/v2-ec52961e6219aa4a3ad79f996f7995d5_720w.jpg',NULL,0,0,'2025-08-14 01:48:37','2025-08-15 00:53:44');

/*Table structure for table `work` */

DROP TABLE IF EXISTS `work`;

CREATE TABLE `work` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '作品ID',
  `user_id` bigint NOT NULL COMMENT '发布者ID',
  `content` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '作品内容',
  `images_url` text CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci COMMENT '封面图URL',
  `is_selected` tinyint NOT NULL DEFAULT '0' COMMENT '是否精选（0-否，1-是）',
  `selected_time` datetime DEFAULT NULL COMMENT '精选时间',
  `view_count` int NOT NULL DEFAULT '0' COMMENT '浏览量',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '发布时间',
  `update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`) COMMENT '用户ID索引',
  KEY `idx_is_selected` (`is_selected`) COMMENT '精选状态索引',
  CONSTRAINT `fk_work_user` FOREIGN KEY (`user_id`) REFERENCES `user` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='作品表';

/*Data for the table `work` */

/*Table structure for table `work_image` */

DROP TABLE IF EXISTS `work_image`;

CREATE TABLE `work_image` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '图片ID',
  `work_id` bigint NOT NULL COMMENT '关联的作品ID',
  `image_url` varchar(255) NOT NULL COMMENT '图片URL地址',
  `sort_order` int NOT NULL DEFAULT '0' COMMENT '图片排序（数字越小越靠前）',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '上传时间',
  PRIMARY KEY (`id`),
  KEY `idx_work_id` (`work_id`) COMMENT '作品ID索引',
  CONSTRAINT `fk_image_work` FOREIGN KEY (`work_id`) REFERENCES `work` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='作品图片表（存储作品的多张图片）';

/*Data for the table `work_image` */

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;
