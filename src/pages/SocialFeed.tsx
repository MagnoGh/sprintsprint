import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  Plus, 
  Image, 
  ArrowLeft,
  Trophy,
  Sparkles,
  Camera,
  Users,
  Calendar,
  MapPin,
  Star,
  TrendingUp,
  Crown,
  Shield,
  Award,
  Target,
  Flame,
  Zap,
  Send,
  Hash,
  BookOpen,
  Video,
  CheckCircle2
} from 'lucide-react';

const SocialFeed = () => {
  const navigate = useNavigate();
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [postText, setPostText] = useState('');
  const [activeTab, setActiveTab] = useState('feed');
  
  // Posts tipo Twitter/X
  const [posts, setPosts] = useState([
    {
      id: 1,
      user: 'Marta Silva',
      avatar: '⚽',
      time: '2h',
      type: 'player',
      verified: true,
      badges: ['legend', 'topScorer'],
      content: 'Acabou de sair do treino! Time feminino cada vez mais forte 💪💜 #FutebolFeminino #Empoderamento',
      hashtags: ['FutebolFeminino', 'Empoderamento'],
      image: null,
      likes: 145,
      comments: 32,
      shares: 12,
      isLiked: false
    },
    {
      id: 2,
      user: 'Corinthians Feminino',
      avatar: '🏆',
      time: '3h',
      type: 'organization',
      verified: true,
      badges: ['champion', 'verified'],
      content: 'VITÓRIA! 3x1 contra o Palmeiras! Que atuação incrível das nossas guerreiras! 🖤🤍 #VaiCorinthians #FutebolFeminino',
      hashtags: ['VaiCorinthians', 'FutebolFeminino'],
      image: null,
      likes: 287,
      comments: 89,
      shares: 45,
      isLiked: true
    },
    {
      id: 3,
      user: 'Debinha',
      avatar: '⭐',
      time: '5h',
      type: 'player',
      verified: true,
      badges: ['international', 'creative'],
      content: 'Preparação física é essencial! 💪 Compartilhando alguns exercícios que faço na rotina. #Treino #Performance',
      hashtags: ['Treino', 'Performance'],
      image: null,
      likes: 198,
      comments: 45,
      shares: 23,
      isLiked: false
    }
  ]);

  // Stories tipo Instagram
  const stories = [
    { id: 1, name: 'Sua História', avatar: '💜', isOwn: true, type: 'new' },
    { id: 2, name: 'Marta', avatar: '⚽', hasStory: true, type: 'training' },
    { id: 3, name: 'Corinthians', avatar: '🏆', hasStory: true, type: 'match' },
    { id: 4, name: 'CBF', avatar: '🇧🇷', hasStory: true, type: 'news' },
    { id: 5, name: 'Debinha', avatar: '⭐', hasStory: true, type: 'backstage' },
    { id: 6, name: 'Adriana', avatar: '🌟', hasStory: true, type: 'celebration' }
  ];

  // Comunidades tipo Reddit/Discord
  const communities = [
    { 
      id: 1, 
      name: 'Futebol Feminino SP', 
      members: '2.3k', 
      online: 145,
      isJoined: true,
      icon: '⚽',
      description: 'Discussões sobre futebol feminino em São Paulo'
    },
    { 
      id: 2, 
      name: 'Técnicas e Táticas', 
      members: '1.8k', 
      online: 89,
      isJoined: false,
      icon: '📊',
      description: 'Análises táticas e técnicas do futebol'
    },
    { 
      id: 3, 
      name: 'Nutrição no Esporte', 
      members: '956', 
      online: 34,
      isJoined: true,
      icon: '🥗',
      description: 'Dicas de alimentação para atletas'
    },
    { 
      id: 4, 
      name: 'Igualdade no Esporte', 
      members: '3.2k', 
      online: 234,
      isJoined: true,
      icon: '⚖️',
      description: 'Discussões sobre igualdade e empoderamento'
    }
  ];

  // Desafios tipo TikTok/Strava
  const challenges = [
    {
      id: 1,
      title: 'Desafio 100 Gols',
      description: 'Marque 100 gols em treinos este mês',
      icon: Target,
      participants: 234,
      progress: 67,
      daysLeft: 12,
      reward: 'Selo Artilheira'
    },
    {
      id: 2,
      title: 'Maratona de Treinos',
      description: '30 dias consecutivos de treino',
      icon: Flame,
      participants: 456,
      progress: 23,
      daysLeft: 7,
      reward: 'Selo Dedicação'
    },
    {
      id: 3,
      title: 'Skills Challenge',
      description: 'Domine 5 novas técnicas',
      icon: Zap,
      participants: 189,
      progress: 40,
      daysLeft: 15,
      reward: 'Selo Habilidosa'
    }
  ];

  // Sistema de badges tipo LinkedIn/Twitch
  const badgeTypes: Record<string, { name: string; icon: any; color: string }> = {
    legend: { name: 'Lenda', icon: Crown, color: 'text-warning' },
    topScorer: { name: 'Artilheira', icon: Target, color: 'text-success' },
    champion: { name: 'Campeã', icon: Trophy, color: 'text-warning' },
    verified: { name: 'Verificado', icon: Shield, color: 'text-accent' },
    international: { name: 'Internacional', icon: Star, color: 'text-primary' },
    creative: { name: 'Criativa', icon: Sparkles, color: 'text-accent' }
  };

  // Tópicos em alta
  const trendingTopics = [
    { tag: 'FutebolFeminino', posts: '12.5k', trend: '+45%' },
    { tag: 'Empoderamento', posts: '8.9k', trend: '+32%' },
    { tag: 'VaiCorinthians', posts: '6.7k', trend: '+28%' },
    { tag: 'SeleçãoBrasileira', posts: '15.2k', trend: '+67%' },
    { tag: 'IgualdadeNoEsporte', posts: '4.3k', trend: '+19%' }
  ];

  // Eventos
  const events = [
    {
      id: 1,
      name: 'Campeonato Feminino SP',
      date: '20 Set',
      location: 'Pacaembu, SP',
      participants: 145,
      type: 'competition'
    },
    {
      id: 2,
      name: 'Pelada Feminina',
      date: '25 Set',
      location: 'Vila Madalena, SP',
      participants: 32,
      type: 'friendly'
    }
  ];

  const handleCreatePost = () => {
    if (postText.trim()) {
      const hashtags = postText.match(/#[\w]+/g) || [];
      const newPost = {
        id: posts.length + 1,
        user: 'Maria Silva',
        avatar: '💜',
        time: 'agora',
        type: 'player' as const,
        verified: false,
        badges: [],
        content: postText,
        hashtags: hashtags.map(tag => tag.slice(1)),
        image: null,
        likes: 0,
        comments: 0,
        shares: 0,
        isLiked: false
      };
      setPosts([newPost, ...posts]);
      setPostText('');
      setIsPostModalOpen(false);
    }
  };

  const renderBadges = (badges: string[]) => {
    return badges.map((badgeKey) => {
      const badge = badgeTypes[badgeKey];
      if (!badge) return null;
      const BadgeIcon = badge.icon;
      return (
        <div key={badgeKey} className={`${badge.color} flex items-center gap-1`} title={badge.name}>
          <BadgeIcon className="h-4 w-4" />
        </div>
      );
    });
  };

  const handleLike = (postId: number) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            isLiked: !post.isLiked, 
            likes: post.isLiked ? post.likes - 1 : post.likes + 1 
          }
        : post
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Header com Tabs de Navegação */}
      <div className="bg-card/80 backdrop-blur-sm border-b border-border shadow-card sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-4 gap-4">
            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/dashboard')}
                className="hover:bg-muted/50"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Dashboard
              </Button>
              <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center shadow-soft">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">MainStreet Social</h1>
                <p className="text-sm text-muted-foreground">Rede do Futebol Feminino</p>
              </div>
            </div>
            
            <Dialog open={isPostModalOpen} onOpenChange={setIsPostModalOpen}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-primary text-white shadow-soft hover:shadow-card transition-smooth">
                  <Send className="h-4 w-4 mr-2" />
                  Publicar
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px] bg-gradient-card border-0 shadow-card">
                <DialogHeader>
                  <DialogTitle className="text-foreground flex items-center">
                    <Sparkles className="h-5 w-5 mr-2 text-primary" />
                    Criar Nova Postagem
                  </DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <Textarea
                    placeholder="O que está acontecendo? Use # para hashtags..."
                    value={postText}
                    onChange={(e) => setPostText(e.target.value)}
                    className="min-h-[120px] bg-card/50 border-border focus:border-primary/50 resize-none"
                  />
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="hover:bg-primary/10">
                      <Camera className="h-4 w-4 mr-2" />
                      Foto
                    </Button>
                    <Button variant="outline" size="sm" className="hover:bg-primary/10">
                      <Video className="h-4 w-4 mr-2" />
                      Vídeo
                    </Button>
                    <Button variant="outline" size="sm" className="hover:bg-primary/10">
                      <Hash className="h-4 w-4 mr-2" />
                      Tag
                    </Button>
                  </div>
                  <Button 
                    onClick={handleCreatePost}
                    className="w-full bg-gradient-primary text-white shadow-soft hover:shadow-card transition-smooth"
                    disabled={!postText.trim()}
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Publicar
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          
          {/* Navigation Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="pb-0">
            <TabsList className="w-full justify-start bg-transparent border-b-0 h-auto p-0">
              <TabsTrigger value="feed" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none bg-transparent">
                <TrendingUp className="h-4 w-4 mr-2" />
                Feed
              </TabsTrigger>
              <TabsTrigger value="communities" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none bg-transparent">
                <Users className="h-4 w-4 mr-2" />
                Comunidades
              </TabsTrigger>
              <TabsTrigger value="challenges" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none bg-transparent">
                <Target className="h-4 w-4 mr-2" />
                Desafios
              </TabsTrigger>
              <TabsTrigger value="events" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none bg-transparent">
                <Calendar className="h-4 w-4 mr-2" />
                Eventos
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Tabs value={activeTab} className="space-y-6">
          {/* Feed Principal - Tipo Twitter/X */}
          <TabsContent value="feed" className="mt-0">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              
              {/* Sidebar Esquerda - Sistema de Reconhecimento */}
              <div className="hidden lg:block space-y-6">
                <Card className="bg-gradient-card border-0 shadow-card">
                  <CardHeader className="pb-3">
                    <h3 className="font-semibold text-foreground flex items-center">
                      <Award className="h-5 w-5 mr-2 text-warning" />
                      Seus Reconhecimentos
                    </h3>
                  </CardHeader>
                  <CardContent className="pt-0 space-y-4">
                    <div className="grid grid-cols-3 gap-2">
                      <div className="flex flex-col items-center p-2 bg-warning/10 rounded-lg">
                        <Crown className="h-6 w-6 text-warning mb-1" />
                        <span className="text-xs text-foreground">Lenda</span>
                      </div>
                      <div className="flex flex-col items-center p-2 bg-success/10 rounded-lg">
                        <Target className="h-6 w-6 text-success mb-1" />
                        <span className="text-xs text-foreground">100 Gols</span>
                      </div>
                      <div className="flex flex-col items-center p-2 bg-accent/10 rounded-lg">
                        <Shield className="h-6 w-6 text-accent mb-1" />
                        <span className="text-xs text-foreground">Verificada</span>
                      </div>
                      <div className="flex flex-col items-center p-2 bg-primary/10 rounded-lg">
                        <Star className="h-6 w-6 text-primary mb-1" />
                        <span className="text-xs text-foreground">MVP</span>
                      </div>
                      <div className="flex flex-col items-center p-2 bg-muted rounded-lg opacity-50">
                        <Trophy className="h-6 w-6 text-muted-foreground mb-1" />
                        <span className="text-xs text-muted-foreground">Campeã</span>
                      </div>
                      <div className="flex flex-col items-center p-2 bg-muted rounded-lg opacity-50">
                        <Flame className="h-6 w-6 text-muted-foreground mb-1" />
                        <span className="text-xs text-muted-foreground">30 Dias</span>
                      </div>
                    </div>
                    <div className="pt-2 border-t border-border">
                      <p className="text-xs text-muted-foreground mb-2">Progresso de Nível</p>
                      <div className="flex items-center gap-2">
                        <Progress value={65} className="flex-1" />
                        <span className="text-xs font-semibold text-foreground">65%</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">Level 12 → Level 13</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-card border-0 shadow-card">
                  <CardHeader className="pb-3">
                    <h3 className="font-semibold text-foreground flex items-center">
                      <Users className="h-5 w-5 mr-2 text-primary" />
                      Comunidades
                    </h3>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-3">
                      {communities.slice(0, 3).map((community) => (
                        <div key={community.id} className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="text-xl">{community.icon}</div>
                            <div>
                              <p className="text-sm font-medium text-foreground">{community.name}</p>
                              <p className="text-xs text-muted-foreground">{community.members} membros</p>
                            </div>
                          </div>
                          {community.isJoined && (
                            <CheckCircle2 className="h-4 w-4 text-success" />
                          )}
                        </div>
                      ))}
                    </div>
                    <Button variant="ghost" className="w-full mt-3 text-primary hover:bg-primary/10" onClick={() => setActiveTab('communities')}>
                      Ver todas
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Feed Central */}
              <div className="lg:col-span-2 space-y-6">
                {/* Stories - Tipo Instagram */}
                <Card className="bg-gradient-card border-0 shadow-card">
                  <CardContent className="p-4">
                    <div className="flex space-x-4 overflow-x-auto pb-2 scrollbar-hide">
                      {stories.map((story) => (
                        <div key={story.id} className="flex flex-col items-center space-y-2 min-w-[70px] cursor-pointer group">
                          <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl shadow-soft transition-smooth ${
                            story.isOwn 
                              ? 'bg-gradient-primary text-white hover:shadow-card' 
                              : story.hasStory 
                                ? 'bg-gradient-primary text-white hover:shadow-card ring-4 ring-primary/30' 
                                : 'bg-muted text-muted-foreground hover:bg-muted/80'
                          }`}>
                            {story.isOwn ? <Plus className="h-7 w-7" /> : story.avatar}
                          </div>
                          <span className="text-xs text-foreground text-center truncate w-full group-hover:text-primary transition-smooth">
                            {story.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Posts - Formato Twitter/X */}
                <div className="space-y-4">
                  {posts.map((post) => (
                    <Card key={post.id} className="bg-gradient-card border-0 shadow-card hover:shadow-soft transition-smooth">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start space-x-3 flex-1">
                            <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center shadow-soft text-white text-lg flex-shrink-0">
                              {post.avatar}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <h3 className="font-semibold text-foreground">{post.user}</h3>
                                {post.verified && <Shield className="h-4 w-4 text-accent flex-shrink-0" />}
                                <div className="flex items-center gap-1">
                                  {renderBadges(post.badges)}
                                </div>
                              </div>
                              <p className="text-sm text-muted-foreground">{post.time}</p>
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      
                      <CardContent className="pt-0">
                        <p className="text-foreground mb-3 leading-relaxed whitespace-pre-wrap">{post.content}</p>
                        
                        {post.hashtags && post.hashtags.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-3">
                            {post.hashtags.map((tag, idx) => (
                              <Badge key={idx} variant="secondary" className="text-primary hover:bg-primary/10 cursor-pointer">
                                #{tag}
                              </Badge>
                            ))}
                          </div>
                        )}
                        
                        {post.image && (
                          <div className="mb-3 rounded-lg overflow-hidden shadow-card">
                            <img 
                              src={post.image} 
                              alt="Post content" 
                              className="w-full h-64 object-cover"
                            />
                          </div>
                        )}
                        
                        <div className="flex items-center justify-between pt-3 border-t border-border">
                          <div className="flex items-center gap-1">
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => handleLike(post.id)}
                              className={`hover:bg-destructive/10 ${post.isLiked ? 'text-destructive' : 'text-muted-foreground'}`}
                            >
                              <Heart className={`h-4 w-4 mr-1 ${post.isLiked ? 'fill-current' : ''}`} />
                              {post.likes}
                            </Button>
                            <Button variant="ghost" size="sm" className="text-muted-foreground hover:bg-primary/10 hover:text-primary">
                              <MessageCircle className="h-4 w-4 mr-1" />
                              {post.comments}
                            </Button>
                            <Button variant="ghost" size="sm" className="text-muted-foreground hover:bg-accent/10 hover:text-accent">
                              <Share2 className="h-4 w-4 mr-1" />
                              {post.shares}
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                <div className="text-center">
                  <Button variant="outline" className="hover:bg-primary/10 hover:text-primary hover:border-primary/20">
                    Carregar mais
                  </Button>
                </div>
              </div>

              {/* Sidebar Direita - Trending e Desafios */}
              <div className="hidden lg:block space-y-6">
                {/* Tópicos em Alta */}
                <Card className="bg-gradient-card border-0 shadow-card">
                  <CardHeader className="pb-3">
                    <h3 className="font-semibold text-foreground flex items-center">
                      <TrendingUp className="h-5 w-5 mr-2 text-success" />
                      Trending Topics
                    </h3>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-3">
                      {trendingTopics.map((topic, idx) => (
                        <div key={idx} className="flex items-center justify-between p-2 hover:bg-primary/5 rounded-lg cursor-pointer transition-smooth">
                          <div className="flex-1">
                            <div className="flex items-center gap-1">
                              <Hash className="h-3 w-3 text-primary" />
                              <p className="text-sm font-semibold text-foreground">{topic.tag}</p>
                            </div>
                            <p className="text-xs text-muted-foreground">{topic.posts} posts</p>
                          </div>
                          <Badge variant="outline" className="text-success border-success/20 bg-success/5">
                            {topic.trend}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Desafios Rápidos */}
                <Card className="bg-gradient-card border-0 shadow-card">
                  <CardHeader className="pb-3">
                    <h3 className="font-semibold text-foreground flex items-center">
                      <Target className="h-5 w-5 mr-2 text-warning" />
                      Desafios Ativos
                    </h3>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-3">
                      {challenges.slice(0, 2).map((challenge) => {
                        const ChallengeIcon = challenge.icon;
                        return (
                          <div key={challenge.id} className="p-3 bg-primary/5 rounded-lg hover:bg-primary/10 cursor-pointer transition-smooth">
                            <div className="flex items-start gap-2 mb-2">
                              <ChallengeIcon className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-foreground">{challenge.title}</p>
                                <p className="text-xs text-muted-foreground">{challenge.participants} participantes</p>
                              </div>
                            </div>
                            <Progress value={challenge.progress} className="h-2 mb-1" />
                            <div className="flex justify-between items-center">
                              <span className="text-xs text-muted-foreground">{challenge.progress}% completo</span>
                              <span className="text-xs text-primary font-semibold">{challenge.daysLeft} dias</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <Button variant="ghost" className="w-full mt-3 text-primary hover:bg-primary/10" onClick={() => setActiveTab('challenges')}>
                      Ver todos desafios
                    </Button>
                  </CardContent>
                </Card>

                {/* Próximos Eventos */}
                <Card className="bg-gradient-card border-0 shadow-card">
                  <CardHeader className="pb-3">
                    <h3 className="font-semibold text-foreground flex items-center">
                      <Calendar className="h-5 w-5 mr-2 text-accent" />
                      Próximos Eventos
                    </h3>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-3">
                      {events.map((event) => (
                        <div key={event.id} className="p-2 hover:bg-accent/5 rounded-lg cursor-pointer transition-smooth">
                          <p className="text-sm font-semibold text-foreground">{event.name}</p>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                            <Calendar className="h-3 w-3" />
                            <span>{event.date}</span>
                            <MapPin className="h-3 w-3 ml-1" />
                            <span>{event.location}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Button variant="ghost" className="w-full mt-3 text-primary hover:bg-primary/10" onClick={() => setActiveTab('events')}>
                      Ver todos eventos
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Comunidades - Tipo Reddit/Discord */}
          <TabsContent value="communities" className="mt-0">
            <div className="max-w-4xl mx-auto">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-foreground mb-2">Comunidades</h2>
                <p className="text-muted-foreground">Participe de grupos e discussões sobre futebol feminino</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {communities.map((community) => (
                  <Card key={community.id} className="bg-gradient-card border-0 shadow-card hover:shadow-soft transition-smooth">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="text-3xl">{community.icon}</div>
                          <div>
                            <h3 className="font-semibold text-foreground">{community.name}</h3>
                            <p className="text-sm text-muted-foreground">{community.members} membros • {community.online} online</p>
                          </div>
                        </div>
                        {community.isJoined && (
                          <CheckCircle2 className="h-5 w-5 text-success" />
                        )}
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <CardDescription className="mb-4">{community.description}</CardDescription>
                      <Button 
                        variant={community.isJoined ? "outline" : "default"}
                        className={community.isJoined ? "w-full" : "w-full bg-gradient-primary text-white"}
                      >
                        {community.isJoined ? 'Membro' : 'Participar'}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Desafios - Tipo TikTok/Strava */}
          <TabsContent value="challenges" className="mt-0">
            <div className="max-w-4xl mx-auto">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-foreground mb-2">Desafios Ativos</h2>
                <p className="text-muted-foreground">Participe de desafios e ganhe reconhecimentos</p>
              </div>
              
              <div className="space-y-4">
                {challenges.map((challenge) => {
                  const ChallengeIcon = challenge.icon;
                  return (
                    <Card key={challenge.id} className="bg-gradient-card border-0 shadow-card hover:shadow-soft transition-smooth">
                      <CardHeader>
                        <div className="flex items-start gap-3">
                          <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center shadow-soft flex-shrink-0">
                            <ChallengeIcon className="h-6 w-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between">
                              <div>
                                <h3 className="font-semibold text-foreground text-lg">{challenge.title}</h3>
                                <p className="text-sm text-muted-foreground">{challenge.description}</p>
                              </div>
                              <Badge variant="secondary" className="text-warning bg-warning/10">
                                <Trophy className="h-3 w-3 mr-1" />
                                {challenge.reward}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">{challenge.participants} participantes</span>
                            <span className="text-primary font-semibold">{challenge.daysLeft} dias restantes</span>
                          </div>
                          <div>
                            <div className="flex justify-between text-sm mb-2">
                              <span className="text-foreground">Progresso</span>
                              <span className="text-primary font-semibold">{challenge.progress}%</span>
                            </div>
                            <Progress value={challenge.progress} className="h-3" />
                          </div>
                          <Button className="w-full bg-gradient-primary text-white">
                            Participar do Desafio
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </TabsContent>

          {/* Eventos */}
          <TabsContent value="events" className="mt-0">
            <div className="max-w-4xl mx-auto">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-foreground mb-2">Eventos</h2>
                <p className="text-muted-foreground">Participe de eventos e campeonatos</p>
              </div>
              
              <div className="space-y-4">
                {events.map((event) => (
                  <Card key={event.id} className="bg-gradient-card border-0 shadow-card hover:shadow-soft transition-smooth">
                    <CardHeader>
                      <div className="flex items-start gap-4">
                        <div className="text-center bg-gradient-primary rounded-lg p-3 shadow-soft text-white min-w-[60px]">
                          <div className="text-xs font-semibold">{event.date.split(' ')[1]}</div>
                          <div className="text-2xl font-bold">{event.date.split(' ')[0]}</div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-semibold text-foreground text-lg">{event.name}</h3>
                              <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                                <MapPin className="h-4 w-4" />
                                <span>{event.location}</span>
                              </div>
                            </div>
                            <Badge variant={event.type === 'competition' ? 'default' : 'secondary'}>
                              {event.type === 'competition' ? 'Competição' : 'Amistoso'}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Users className="h-4 w-4" />
                          <span>{event.participants} participantes confirmados</span>
                        </div>
                        <Button className="bg-gradient-primary text-white">
                          Participar
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default SocialFeed;