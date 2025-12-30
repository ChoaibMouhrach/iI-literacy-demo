'use client';

import { useState } from 'react';
import { AdminLayout } from '@/components/admin-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { mockModules, getReviewsByLesson, mockLessons } from '@/lib/mock-data';
import { Module, Lesson, Document } from '@/lib/types';
import { Plus, ChevronDown, ChevronRight, Pencil, Trash2, Video, Star, MessageSquare, Upload, FileVideo, FileText, X, GripVertical, BookOpen, Clock, ImageIcon } from 'lucide-react';
import Image from 'next/image';
import { toast } from 'sonner';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

function SortableModuleCard({ module, isExpanded, onToggle, onEdit, onDelete, onToggleEnabled, stats, children }: { 
  module: Module; 
  isExpanded: boolean;
  onToggle: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onToggleEnabled: () => void;
  stats: { lessonCount: number; totalDuration: number; totalDocs: number };
  children: React.ReactNode;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: module.id });
  
  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
      }}
      {...attributes}
      className="mb-4"
    >
      <Card className={`overflow-hidden rounded-md shadow-none ${!module.enabled ? 'opacity-60' : ''} ${isDragging ? 'ring-2 ring-primary' : ''}`}>
        {/* Module Header - Horizontal Layout with Large Thumbnail */}
        <div className="flex">
          {/* Left: Thumbnail */}
          <div className="relative w-48 shrink-0">
            {module.thumbnailUrl ? (
              <Image 
                src={module.thumbnailUrl} 
                alt={module.title}
                width={192}
                height={160}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center min-h-[140px]">
                <BookOpen className="h-10 w-10 text-primary/40" />
              </div>
            )}
            {/* Drag Handle Overlay */}
            <button 
              {...listeners} 
              className="absolute top-2 left-2 z-20 cursor-grab active:cursor-grabbing p-1.5 bg-background/80 backdrop-blur-sm rounded-md hover:bg-background transition-colors touch-none"
            >
              <GripVertical className="h-4 w-4 text-muted-foreground" />
            </button>
            {/* Module Order Badge */}
            <div className="absolute bottom-2 left-2 z-20 px-2 py-0.5 bg-background/90 backdrop-blur-sm rounded text-xs font-medium">
              Module {module.order}
            </div>
          </div>
          
          {/* Right: Content */}
          <div className="flex-1 p-4 flex flex-col">
            {/* Top Row: Title + Actions */}
            <div className="flex items-start justify-between gap-4 mb-2">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-lg leading-tight">{module.title}</h3>
                  {!module.enabled && <Badge variant="secondary" className="text-xs">Disabled</Badge>}
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">{module.description}</p>
              </div>
              
              {/* Actions */}
              <div className="flex items-center gap-1 shrink-0">
                <div className="flex items-center gap-2 mr-2 px-2 py-1 rounded-md bg-muted/50">
                  <span className="text-xs text-muted-foreground">Active</span>
                  <Switch checked={module.enabled} onCheckedChange={onToggleEnabled} />
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onEdit}>
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={onDelete}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            {/* Stats Row */}
            <div className="flex items-center gap-4 mt-auto pt-3 border-t">
              <div className="flex items-center gap-1.5 text-sm">
                <div className="p-1 rounded bg-blue-500/10">
                  <Video className="h-3.5 w-3.5 text-blue-500" />
                </div>
                <span className="text-muted-foreground">{stats.lessonCount} lessons</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm">
                <div className="p-1 rounded bg-green-500/10">
                  <Clock className="h-3.5 w-3.5 text-green-500" />
                </div>
                <span className="text-muted-foreground">{stats.totalDuration} min</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm">
                <div className="p-1 rounded bg-orange-500/10">
                  <FileText className="h-3.5 w-3.5 text-orange-500" />
                </div>
                <span className="text-muted-foreground">{stats.totalDocs} docs</span>
              </div>
              
              {/* Expand Button */}
              <Button 
                variant="ghost" 
                size="sm" 
                className="ml-auto gap-1.5 text-muted-foreground hover:text-foreground"
                onClick={onToggle}
              >
                {isExpanded ? 'Collapse' : 'Manage Lessons'}
                {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </div>
        
        {/* Expanded Content */}
        {isExpanded && (
          <CardContent className="pt-0 pb-4 px-4 border-t bg-muted/20">
            {children}
          </CardContent>
        )}
      </Card>
    </div>
  );
}

function SortableLessonRow({ lesson, index, onEdit, onDelete, onToggleEnabled, onToggleReviews, reviewsExpanded }: { 
  lesson: Lesson; 
  index: number;
  onEdit: () => void;
  onDelete: () => void;
  onToggleEnabled: () => void;
  onToggleReviews: () => void;
  reviewsExpanded: boolean;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: lesson.id });
  const lessonReviews = getReviewsByLesson(lesson.id);
  const totalDuration = Math.floor(lesson.videoDuration / 60);
  
  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
      }}
      {...attributes}
    >
      <div className={`group p-3 rounded-lg border bg-background hover:bg-muted/30 mb-2 transition-colors ${isDragging ? 'ring-2 ring-primary shadow-lg' : ''} ${!lesson.enabled ? 'opacity-50' : ''}`}>
        <div className="flex items-center gap-3">
          {/* Drag Handle */}
          <button {...listeners} className="cursor-grab active:cursor-grabbing p-1.5 hover:bg-muted rounded-md touch-none opacity-0 group-hover:opacity-100 transition-opacity">
            <GripVertical className="h-4 w-4 text-muted-foreground" />
          </button>
          
          {/* Lesson Number */}
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-sm font-semibold text-primary">
            {index + 1}
          </div>
          
          {/* Lesson Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-medium truncate">{lesson.title}</span>
              {!lesson.enabled && <Badge variant="outline" className="text-xs shrink-0">Draft</Badge>}
            </div>
          </div>
          
          {/* Stats Pills */}
          <div className="hidden sm:flex items-center gap-2">
            <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-muted text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              {totalDuration}m
            </div>
            <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-muted text-xs text-muted-foreground">
              <FileText className="h-3 w-3" />
              {lesson.documents.length}
            </div>
            {lessonReviews.length > 0 && (
              <button 
                onClick={onToggleReviews} 
                className="flex items-center gap-1 px-2 py-1 rounded-full bg-yellow-500/10 text-xs text-yellow-600 hover:bg-yellow-500/20 transition-colors"
              >
                <Star className="h-3 w-3 fill-current" />
                {lessonReviews.length}
                {reviewsExpanded ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
              </button>
            )}
          </div>
          
          {/* Actions */}
          <div className="flex items-center gap-1 shrink-0">
            <Switch checked={lesson.enabled} onCheckedChange={onToggleEnabled} />
            <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity" onClick={onEdit}>
              <Pencil className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive" onClick={onDelete}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
        
        {/* Reviews Section */}
        {reviewsExpanded && lessonReviews.length > 0 && (
          <div className="mt-3 pt-3 border-t space-y-2">
            {lessonReviews.map((review) => (
              <div key={review.id} className="p-3 rounded-lg bg-muted/50 text-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">{review.studentName}</span>
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[1,2,3,4,5].map(s => (
                        <Star key={s} className={`h-3 w-3 ${s <= review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground/20'}`} />
                      ))}
                    </div>
                    <Badge variant={review.status === 'approved' ? 'default' : 'secondary'} className="text-xs">{review.status}</Badge>
                  </div>
                </div>
                <p className="text-muted-foreground">{review.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ContentManagementPage() {
  const [modules, setModules] = useState<Module[]>(() => [...mockModules].sort((a, b) => a.order - b.order));
  const [lessons, setLessons] = useState<Lesson[]>(() => [...mockLessons]);
  const [expandedModules, setExpandedModules] = useState<Set<string>>(new Set(['m1']));
  const [expandedReviews, setExpandedReviews] = useState<Set<string>>(new Set());
  
  // Dialog states
  const [editingModule, setEditingModule] = useState<Module | null>(null);
  const [editingLesson, setEditingLesson] = useState<Lesson | null>(null);
  const [newModuleOpen, setNewModuleOpen] = useState(false);
  const [newLessonOpen, setNewLessonOpen] = useState(false);
  const [newLessonModuleId, setNewLessonModuleId] = useState<string>('');
  const [deleteConfirm, setDeleteConfirm] = useState<{ type: 'module' | 'lesson'; id: string } | null>(null);
  
  // Form states
  const [newModuleTitle, setNewModuleTitle] = useState('');
  const [newModuleDescription, setNewModuleDescription] = useState('');
  const [newLessonTitle, setNewLessonTitle] = useState('');
  const [newLessonDescription, setNewLessonDescription] = useState('');
  const [newLessonDuration, setNewLessonDuration] = useState('15');
  const [newLessonVideo, setNewLessonVideo] = useState<File | null>(null);
  const [newLessonDocuments, setNewLessonDocuments] = useState<File[]>([]);
  const [editLessonVideo, setEditLessonVideo] = useState<File | null>(null);
  const [editLessonDocuments, setEditLessonDocuments] = useState<File[]>([]);
  const [newModuleThumbnail, setNewModuleThumbnail] = useState<File | null>(null);
  const [editModuleThumbnail, setEditModuleThumbnail] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const toggleModule = (moduleId: string) => {
    setExpandedModules(prev => {
      const next = new Set(prev);
      if (next.has(moduleId)) next.delete(moduleId);
      else next.add(moduleId);
      return next;
    });
  };

  const toggleReviews = (lessonId: string) => {
    setExpandedReviews(prev => {
      const next = new Set(prev);
      if (next.has(lessonId)) next.delete(lessonId);
      else next.add(lessonId);
      return next;
    });
  };

  const toggleModuleEnabled = (moduleId: string) => {
    setModules(prev => prev.map(m => m.id === moduleId ? { ...m, enabled: !m.enabled } : m));
    const module = modules.find(m => m.id === moduleId);
    toast.success(`Module ${module?.enabled ? 'disabled' : 'enabled'}`);
  };

  const toggleLessonEnabled = (lessonId: string) => {
    setLessons(prev => prev.map(l => l.id === lessonId ? { ...l, enabled: !l.enabled } : l));
    const lesson = lessons.find(l => l.id === lessonId);
    toast.success(`Lesson ${lesson?.enabled ? 'disabled' : 'enabled'}`);
  };

  const handleModuleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    
    setModules(prev => {
      const oldIndex = prev.findIndex(m => m.id === active.id);
      const newIndex = prev.findIndex(m => m.id === over.id);
      const reordered = arrayMove(prev, oldIndex, newIndex);
      return reordered.map((m, i) => ({ ...m, order: i + 1 }));
    });
    toast.success('Module order updated');
  };

  const handleLessonDragEnd = (moduleId: string) => (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    
    setLessons(prev => {
      const moduleLessons = prev.filter(l => l.moduleId === moduleId);
      const otherLessons = prev.filter(l => l.moduleId !== moduleId);
      
      const oldIndex = moduleLessons.findIndex(l => l.id === active.id);
      const newIndex = moduleLessons.findIndex(l => l.id === over.id);
      const reordered = arrayMove(moduleLessons, oldIndex, newIndex).map((l, i) => ({ ...l, order: i + 1 }));
      
      return [...otherLessons, ...reordered];
    });
    toast.success('Lesson order updated');
  };

  const getDocType = (filename: string): 'pdf' | 'slides' | 'other' => {
    const ext = filename.split('.').pop()?.toLowerCase();
    if (ext === 'pdf') return 'pdf';
    if (['ppt', 'pptx'].includes(ext || '')) return 'slides';
    return 'other';
  };

  const handleCreateModule = () => {
    if (!newModuleTitle.trim()) return;
    setSaving(true);
    setTimeout(() => {
      const newModule: Module = {
        id: `m${Date.now()}`,
        title: newModuleTitle,
        description: newModuleDescription,
        order: modules.length + 1,
        enabled: true,
        thumbnailUrl: newModuleThumbnail ? URL.createObjectURL(newModuleThumbnail) : undefined
      };
      setModules(prev => [...prev, newModule]);
      setNewModuleTitle('');
      setNewModuleDescription('');
      setNewModuleThumbnail(null);
      setNewModuleOpen(false);
      setSaving(false);
      toast.success('Module created');
    }, 300);
  };

  const handleUpdateModule = () => {
    if (!editingModule) return;
    setSaving(true);
    setTimeout(() => {
      let updatedModule = { ...editingModule };
      if (editModuleThumbnail) {
        updatedModule.thumbnailUrl = URL.createObjectURL(editModuleThumbnail);
      }
      setModules(prev => prev.map(m => m.id === editingModule.id ? updatedModule : m));
      setEditingModule(null);
      setEditModuleThumbnail(null);
      setSaving(false);
      toast.success('Module updated');
    }, 300);
  };

  const handleDeleteModule = (moduleId: string) => {
    setModules(prev => prev.filter(m => m.id !== moduleId));
    setLessons(prev => prev.filter(l => l.moduleId !== moduleId));
    setDeleteConfirm(null);
    toast.success('Module deleted');
  };

  const handleCreateLesson = () => {
    if (!newLessonTitle.trim() || !newLessonModuleId) return;
    setSaving(true);
    const moduleLessons = lessons.filter(l => l.moduleId === newLessonModuleId);
    setTimeout(() => {
      const newLesson: Lesson = {
        id: `l${Date.now()}`,
        moduleId: newLessonModuleId,
        title: newLessonTitle,
        description: newLessonDescription,
        order: moduleLessons.length + 1,
        enabled: true,
        videoUrl: newLessonVideo ? URL.createObjectURL(newLessonVideo) : '/videos/sample.mp4',
        videoDuration: parseInt(newLessonDuration) * 60,
        documents: newLessonDocuments.map((doc, i): Document => ({
          id: `d${Date.now()}-${i}`,
          lessonId: `l${Date.now()}`,
          title: doc.name.replace(/\.[^/.]+$/, ''),
          type: getDocType(doc.name),
          url: URL.createObjectURL(doc)
        })),
        reviewsEnabled: true,
        requireComments: false
      };
      setLessons(prev => [...prev, newLesson]);
      setNewLessonTitle('');
      setNewLessonDescription('');
      setNewLessonDuration('15');
      setNewLessonVideo(null);
      setNewLessonDocuments([]);
      setNewLessonOpen(false);
      setSaving(false);
      toast.success('Lesson created');
    }, 300);
  };

  const handleUpdateLesson = () => {
    if (!editingLesson) return;
    setSaving(true);
    setTimeout(() => {
      let updatedLesson = { ...editingLesson };
      if (editLessonVideo) {
        updatedLesson.videoUrl = URL.createObjectURL(editLessonVideo);
      }
      if (editLessonDocuments.length > 0) {
        const newDocs: Document[] = editLessonDocuments.map((doc, i) => ({
          id: `d${Date.now()}-${i}`,
          lessonId: editingLesson.id,
          title: doc.name.replace(/\.[^/.]+$/, ''),
          type: getDocType(doc.name),
          url: URL.createObjectURL(doc)
        }));
        updatedLesson.documents = [...updatedLesson.documents, ...newDocs];
      }
      setLessons(prev => prev.map(l => l.id === editingLesson.id ? updatedLesson : l));
      setEditingLesson(null);
      setEditLessonVideo(null);
      setEditLessonDocuments([]);
      setSaving(false);
      toast.success('Lesson updated');
    }, 300);
  };

  const handleDeleteLesson = (lessonId: string) => {
    setLessons(prev => prev.filter(l => l.id !== lessonId));
    setDeleteConfirm(null);
    toast.success('Lesson deleted');
  };

  const getModuleLessons = (moduleId: string) => 
    lessons.filter(l => l.moduleId === moduleId).sort((a, b) => a.order - b.order);

  const getModuleStats = (moduleId: string) => {
    const moduleLessons = getModuleLessons(moduleId);
    const totalDuration = moduleLessons.reduce((acc, l) => acc + l.videoDuration, 0);
    const totalDocs = moduleLessons.reduce((acc, l) => acc + l.documents.length, 0);
    return { lessonCount: moduleLessons.length, totalDuration: Math.floor(totalDuration / 60), totalDocs };
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Content Management</h1>
            <p className="text-muted-foreground text-sm mt-1">Organize your course modules and lessons</p>
          </div>
          <Dialog open={newModuleOpen} onOpenChange={setNewModuleOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Add Module
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Module</DialogTitle>
                <DialogDescription>Create a new module to organize your lessons.</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input id="title" placeholder="Module title" value={newModuleTitle} onChange={(e) => setNewModuleTitle(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" placeholder="Module description" value={newModuleDescription} onChange={(e) => setNewModuleDescription(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Thumbnail Image</Label>
                  <div className="border-2 border-dashed rounded-lg p-4 text-center hover:border-primary/50 transition-colors">
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      id="new-module-thumbnail"
                      onChange={(e) => setNewModuleThumbnail(e.target.files?.[0] || null)}
                    />
                    <label htmlFor="new-module-thumbnail" className="cursor-pointer">
                      {newModuleThumbnail ? (
                        <div className="flex items-center justify-center gap-2">
                          <ImageIcon className="h-5 w-5 text-primary" />
                          <span className="text-sm">{newModuleThumbnail.name}</span>
                          <Button 
                            type="button" 
                            variant="ghost" 
                            size="icon" 
                            className="h-6 w-6"
                            onClick={(e) => { e.preventDefault(); setNewModuleThumbnail(null); }}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-2">
                          <Upload className="h-8 w-8 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">Click to upload thumbnail</span>
                        </div>
                      )}
                    </label>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setNewModuleOpen(false)}>Cancel</Button>
                <Button onClick={handleCreateModule} disabled={!newModuleTitle.trim() || saving}>
                  {saving ? 'Creating...' : 'Create Module'}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Modules List */}
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleModuleDragEnd}>
          <SortableContext items={modules.map(m => m.id)} strategy={verticalListSortingStrategy}>
            {modules.map((module) => {
              const stats = getModuleStats(module.id);
              const moduleLessons = getModuleLessons(module.id);
              const isExpanded = expandedModules.has(module.id);
              
              return (
                <SortableModuleCard
                  key={module.id}
                  module={module}
                  isExpanded={isExpanded}
                  onToggle={() => toggleModule(module.id)}
                  onEdit={() => setEditingModule(module)}
                  onDelete={() => setDeleteConfirm({ type: 'module', id: module.id })}
                  onToggleEnabled={() => toggleModuleEnabled(module.id)}
                  stats={stats}
                >
                  {/* Lessons */}
                  <div className="pt-4">
                    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleLessonDragEnd(module.id)}>
                      <SortableContext items={moduleLessons.map(l => l.id)} strategy={verticalListSortingStrategy}>
                        {moduleLessons.length === 0 ? (
                          <div className="text-center py-8 text-muted-foreground">
                            <Video className="h-8 w-8 mx-auto mb-2 opacity-50" />
                            <p>No lessons yet</p>
                          </div>
                        ) : (
                          moduleLessons.map((lesson, idx) => (
                            <SortableLessonRow
                              key={lesson.id}
                              lesson={lesson}
                              index={idx}
                              onEdit={() => setEditingLesson(lesson)}
                              onDelete={() => setDeleteConfirm({ type: 'lesson', id: lesson.id })}
                              onToggleEnabled={() => toggleLessonEnabled(lesson.id)}
                              onToggleReviews={() => toggleReviews(lesson.id)}
                              reviewsExpanded={expandedReviews.has(lesson.id)}
                            />
                          ))
                        )}
                      </SortableContext>
                    </DndContext>
                    
                    {/* Add Lesson Button */}
                    <Button 
                      variant="outline" 
                      className="w-full mt-2 gap-2" 
                      onClick={() => { setNewLessonModuleId(module.id); setNewLessonOpen(true); }}
                    >
                      <Plus className="h-4 w-4" />
                      Add Lesson
                    </Button>
                  </div>
                </SortableModuleCard>
              );
            })}
          </SortableContext>
        </DndContext>

        {modules.length === 0 && (
          <Card className="p-12 text-center">
            <BookOpen className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
            <h3 className="text-lg font-medium mb-2">No modules yet</h3>
            <p className="text-muted-foreground mb-4">Create your first module to start building your course.</p>
            <Button onClick={() => setNewModuleOpen(true)} className="gap-2">
              <Plus className="h-4 w-4" />
              Add Module
            </Button>
          </Card>
        )}

        {/* Edit Module Dialog */}
        <Dialog open={!!editingModule} onOpenChange={(open) => { if (!open) { setEditingModule(null); setEditModuleThumbnail(null); } }}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Module</DialogTitle>
              <DialogDescription>Update the module details.</DialogDescription>
            </DialogHeader>
            {editingModule && (
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-title">Title</Label>
                  <Input 
                    id="edit-title" 
                    value={editingModule.title} 
                    onChange={(e) => setEditingModule({ ...editingModule, title: e.target.value })} 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-description">Description</Label>
                  <Textarea 
                    id="edit-description" 
                    value={editingModule.description} 
                    onChange={(e) => setEditingModule({ ...editingModule, description: e.target.value })} 
                  />
                </div>
                <div className="space-y-2">
                  <Label>Current Thumbnail</Label>
                  {editingModule.thumbnailUrl ? (
                    <div className="relative w-32 h-20 rounded-lg overflow-hidden bg-muted">
                      <Image 
                        src={editingModule.thumbnailUrl} 
                        alt={editingModule.title}
                        width={128}
                        height={80}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-32 h-20 rounded-lg bg-muted flex items-center justify-center">
                      <ImageIcon className="h-6 w-6 text-muted-foreground/50" />
                    </div>
                  )}
                </div>
                <div className="space-y-2">
                  <Label>Replace Thumbnail</Label>
                  <div className="border-2 border-dashed rounded-lg p-4 text-center hover:border-primary/50 transition-colors">
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      id="edit-module-thumbnail"
                      onChange={(e) => setEditModuleThumbnail(e.target.files?.[0] || null)}
                    />
                    <label htmlFor="edit-module-thumbnail" className="cursor-pointer">
                      {editModuleThumbnail ? (
                        <div className="flex items-center justify-center gap-2">
                          <ImageIcon className="h-5 w-5 text-primary" />
                          <span className="text-sm">{editModuleThumbnail.name}</span>
                          <Button 
                            type="button" 
                            variant="ghost" 
                            size="icon" 
                            className="h-6 w-6"
                            onClick={(e) => { e.preventDefault(); setEditModuleThumbnail(null); }}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-2">
                          <Upload className="h-8 w-8 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">Click to upload new thumbnail</span>
                        </div>
                      )}
                    </label>
                  </div>
                </div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => { setEditingModule(null); setEditModuleThumbnail(null); }}>Cancel</Button>
              <Button onClick={handleUpdateModule} disabled={saving}>
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* New Lesson Dialog */}
        <Dialog open={newLessonOpen} onOpenChange={setNewLessonOpen}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Add New Lesson</DialogTitle>
              <DialogDescription>Create a new lesson with video and documents.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4 max-h-[60vh] overflow-y-auto">
              <div className="space-y-2">
                <Label htmlFor="lesson-title">Title</Label>
                <Input 
                  id="lesson-title" 
                  placeholder="Lesson title" 
                  value={newLessonTitle} 
                  onChange={(e) => setNewLessonTitle(e.target.value)} 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lesson-description">Description</Label>
                <Textarea 
                  id="lesson-description" 
                  placeholder="Lesson description" 
                  value={newLessonDescription} 
                  onChange={(e) => setNewLessonDescription(e.target.value)} 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lesson-duration">Duration (minutes)</Label>
                <Input 
                  id="lesson-duration" 
                  type="number" 
                  min="1"
                  value={newLessonDuration} 
                  onChange={(e) => setNewLessonDuration(e.target.value)} 
                />
              </div>
              <div className="space-y-2">
                <Label>Video File</Label>
                <div className="border-2 border-dashed rounded-lg p-4 text-center hover:border-primary/50 transition-colors">
                  <input 
                    type="file" 
                    accept="video/*" 
                    className="hidden" 
                    id="new-video-upload"
                    onChange={(e) => setNewLessonVideo(e.target.files?.[0] || null)}
                  />
                  <label htmlFor="new-video-upload" className="cursor-pointer">
                    {newLessonVideo ? (
                      <div className="flex items-center justify-center gap-2">
                        <FileVideo className="h-5 w-5 text-primary" />
                        <span className="text-sm">{newLessonVideo.name}</span>
                        <Button 
                          type="button" 
                          variant="ghost" 
                          size="icon" 
                          className="h-6 w-6"
                          onClick={(e) => { e.preventDefault(); setNewLessonVideo(null); }}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-2">
                        <Upload className="h-8 w-8 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">Click to upload video</span>
                      </div>
                    )}
                  </label>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Documents</Label>
                <div className="border-2 border-dashed rounded-lg p-4 text-center hover:border-primary/50 transition-colors">
                  <input 
                    type="file" 
                    accept=".pdf,.ppt,.pptx,.doc,.docx" 
                    multiple
                    className="hidden" 
                    id="new-docs-upload"
                    onChange={(e) => setNewLessonDocuments(Array.from(e.target.files || []))}
                  />
                  <label htmlFor="new-docs-upload" className="cursor-pointer">
                    {newLessonDocuments.length > 0 ? (
                      <div className="space-y-2">
                        {newLessonDocuments.map((doc, i) => (
                          <div key={i} className="flex items-center justify-center gap-2">
                            <FileText className="h-4 w-4 text-primary" />
                            <span className="text-sm">{doc.name}</span>
                          </div>
                        ))}
                        <Button 
                          type="button" 
                          variant="ghost" 
                          size="sm"
                          onClick={(e) => { e.preventDefault(); setNewLessonDocuments([]); }}
                        >
                          Clear all
                        </Button>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-2">
                        <Upload className="h-8 w-8 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">Click to upload documents</span>
                      </div>
                    )}
                  </label>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setNewLessonOpen(false)}>Cancel</Button>
              <Button onClick={handleCreateLesson} disabled={!newLessonTitle.trim() || saving}>
                {saving ? 'Creating...' : 'Create Lesson'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Edit Lesson Dialog */}
        <Dialog open={!!editingLesson} onOpenChange={(open) => !open && setEditingLesson(null)}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Edit Lesson</DialogTitle>
              <DialogDescription>Update the lesson details, video, and documents.</DialogDescription>
            </DialogHeader>
            {editingLesson && (
              <div className="space-y-4 py-4 max-h-[60vh] overflow-y-auto">
                <div className="space-y-2">
                  <Label htmlFor="edit-lesson-title">Title</Label>
                  <Input 
                    id="edit-lesson-title" 
                    value={editingLesson.title} 
                    onChange={(e) => setEditingLesson({ ...editingLesson, title: e.target.value })} 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-lesson-description">Description</Label>
                  <Textarea 
                    id="edit-lesson-description" 
                    value={editingLesson.description} 
                    onChange={(e) => setEditingLesson({ ...editingLesson, description: e.target.value })} 
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-lesson-duration">Duration (minutes)</Label>
                  <Input 
                    id="edit-lesson-duration" 
                    type="number" 
                    min="1"
                    value={Math.floor(editingLesson.videoDuration / 60)} 
                    onChange={(e) => setEditingLesson({ ...editingLesson, videoDuration: parseInt(e.target.value) * 60 })} 
                  />
                </div>
                <div className="space-y-2">
                  <Label>Replace Video</Label>
                  <div className="border-2 border-dashed rounded-lg p-4 text-center hover:border-primary/50 transition-colors">
                    <input 
                      type="file" 
                      accept="video/*" 
                      className="hidden" 
                      id="edit-video-upload"
                      onChange={(e) => setEditLessonVideo(e.target.files?.[0] || null)}
                    />
                    <label htmlFor="edit-video-upload" className="cursor-pointer">
                      {editLessonVideo ? (
                        <div className="flex items-center justify-center gap-2">
                          <FileVideo className="h-5 w-5 text-primary" />
                          <span className="text-sm">{editLessonVideo.name}</span>
                          <Button 
                            type="button" 
                            variant="ghost" 
                            size="icon" 
                            className="h-6 w-6"
                            onClick={(e) => { e.preventDefault(); setEditLessonVideo(null); }}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-2">
                          <Upload className="h-8 w-8 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">Click to upload new video</span>
                        </div>
                      )}
                    </label>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Current Documents ({editingLesson.documents.length})</Label>
                  {editingLesson.documents.length > 0 && (
                    <div className="space-y-1">
                      {editingLesson.documents.map((doc) => (
                        <div key={doc.id} className="flex items-center justify-between p-2 rounded bg-muted/50">
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4" />
                            <span className="text-sm">{doc.title}</span>
                            <Badge variant="secondary" className="text-xs">{doc.type}</Badge>
                          </div>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-6 w-6"
                            onClick={() => setEditingLesson({
                              ...editingLesson,
                              documents: editingLesson.documents.filter(d => d.id !== doc.id)
                            })}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div className="space-y-2">
                  <Label>Add More Documents</Label>
                  <div className="border-2 border-dashed rounded-lg p-4 text-center hover:border-primary/50 transition-colors">
                    <input 
                      type="file" 
                      accept=".pdf,.ppt,.pptx,.doc,.docx" 
                      multiple
                      className="hidden" 
                      id="edit-docs-upload"
                      onChange={(e) => setEditLessonDocuments(Array.from(e.target.files || []))}
                    />
                    <label htmlFor="edit-docs-upload" className="cursor-pointer">
                      {editLessonDocuments.length > 0 ? (
                        <div className="space-y-2">
                          {editLessonDocuments.map((doc, i) => (
                            <div key={i} className="flex items-center justify-center gap-2">
                              <FileText className="h-4 w-4 text-primary" />
                              <span className="text-sm">{doc.name}</span>
                            </div>
                          ))}
                          <Button 
                            type="button" 
                            variant="ghost" 
                            size="sm"
                            onClick={(e) => { e.preventDefault(); setEditLessonDocuments([]); }}
                          >
                            Clear all
                          </Button>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-2">
                          <Upload className="h-8 w-8 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">Click to add documents</span>
                        </div>
                      )}
                    </label>
                  </div>
                </div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => { setEditingLesson(null); setEditLessonVideo(null); setEditLessonDocuments([]); }}>Cancel</Button>
              <Button onClick={handleUpdateLesson} disabled={saving}>
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <Dialog open={!!deleteConfirm} onOpenChange={(open) => !open && setDeleteConfirm(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Confirm Delete</DialogTitle>
              <DialogDescription>
                {deleteConfirm?.type === 'module' 
                  ? 'This will permanently delete the module and all its lessons. This action cannot be undone.'
                  : 'This will permanently delete the lesson. This action cannot be undone.'}
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDeleteConfirm(null)}>Cancel</Button>
              <Button 
                variant="destructive" 
                onClick={() => {
                  if (deleteConfirm?.type === 'module') {
                    handleDeleteModule(deleteConfirm.id);
                  } else if (deleteConfirm?.type === 'lesson') {
                    handleDeleteLesson(deleteConfirm.id);
                  }
                }}
              >
                Delete
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}
