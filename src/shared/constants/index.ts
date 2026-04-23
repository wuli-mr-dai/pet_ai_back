export const JWT_LIFETIME = 60 * 60 * 24 * 7;

export const EXOTIC_PET_CATEGORIES = [
  '爬行类',
  '两栖类',
  '小型哺乳类',
  '鸟类',
  '节肢动物',
  '水族类',
  '其他',
] as const;

export const PET_SPECIES = {
  爬行类: ['豹纹守宫', '睫角守宫', '鬃狮蜥', '绿鬣蜥', '玉米蛇', '猪鼻蛇', '王蛇', '变色龙', '陆龟', '水龟', '苏卡达', '辐射陆龟'],
  两栖类: ['角蛙', '老爷树蛙', '钟角蛙', '非洲爪蟾', '蝾螈', '六角恐龙'],
  小型哺乳类: ['仓鼠', '荷兰猪', '龙猫', '雪貂', '蜜袋鼯', '刺猬', '兔子'],
  鸟类: ['虎皮鹦鹉', '玄凤鹦鹉', '和尚鹦鹉', '文鸟', '十姐妹', '珍珠鸟'],
  节肢动物: ['捕鸟蛛', '睫角守宫(再确认)', '蚂蚁', '蝎子', '螳螂'],
  水族类: ['观赏鱼', '观赏虾', '螺类', '水龟', '水草缸生物'],
  其他: ['其他'],
} as const;

export const HEALTH_STATUS = {
  健康: 'health',
  需观察: 'observation',
  生病: 'sick',
  康复中: 'recovering',
} as const;

export const NOTIFICATION_TYPES = {
  健康提醒: 'health_reminder',
  饮食提醒: 'diet_reminder',
  环境提醒: 'environment_alert',
  AI建议: 'ai_suggestion',
  系统通知: 'system',
} as const;

export const AI_MODEL_TEMPERATURE = 0.7;
export const AI_MAX_TOKENS = 2000;
