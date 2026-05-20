import { format } from 'date-fns';
import { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';

import { TagPicker } from '@/components/tag-picker';
import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTags } from '@/hooks/use-tags';
import { useTheme } from '@/hooks/use-theme';
import { useReloadSignal, useRepository } from '@/lib/repository-context';
import type { Win } from '@/lib/repository';

export type WinFormModalProps = {
  visible: boolean;
  editingWin?: Win | null;
  onClose: () => void;
};

function todayIso(): string {
  return format(new Date(), 'yyyy-MM-dd');
}

function isValidIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const d = new Date(value);
  return !Number.isNaN(d.getTime());
}

export function WinFormModal({ visible, editingWin, onClose }: WinFormModalProps) {
  const theme = useTheme();
  const repository = useRepository();
  const { tags, createTag } = useTags();
  const { bump } = useReloadSignal();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(todayIso());
  const [url, setUrl] = useState('');
  const [tagId, setTagId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!visible) return;
    if (editingWin) {
      setTitle(editingWin.title);
      setDescription(editingWin.description ?? '');
      setDate(editingWin.date.slice(0, 10));
      setUrl(editingWin.url ?? '');
      setTagId(editingWin.tagId);
    } else {
      setTitle('');
      setDescription('');
      setDate(todayIso());
      setUrl('');
      setTagId(tags[0]?.id ?? null);
    }
  }, [visible, editingWin, tags]);

  const canSave = title.trim().length > 0 && tagId !== null && isValidIsoDate(date) && !busy;

  async function save() {
    if (!canSave || !tagId) return;
    setBusy(true);
    try {
      const payload = {
        title: title.trim(),
        description: description.trim() ? description.trim() : null,
        date,
        tagId,
        url: url.trim() ? url.trim() : null,
      };
      if (editingWin) {
        await repository.updateWin(editingWin.id, payload);
      } else {
        await repository.createWin(payload);
      }
      bump();
      onClose();
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!editingWin) return;
    setBusy(true);
    try {
      await repository.deleteWin(editingWin.id);
      bump();
      onClose();
    } finally {
      setBusy(false);
    }
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      presentationStyle="overFullScreen">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.backdrop}>
        <Pressable style={styles.dismissArea} onPress={onClose} />

        <View style={[styles.sheet, { backgroundColor: theme.background, borderColor: theme.border }]}>
          <View style={styles.headerRow}>
            <ThemedText themeColor="text" style={styles.heading}>
              {editingWin ? 'Edit win' : 'New win'}
            </ThemedText>
            <Pressable onPress={onClose} hitSlop={10}>
              <ThemedText themeColor="textSecondary" style={styles.headerAction}>
                Cancel
              </ThemedText>
            </Pressable>
          </View>

          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.body}
            showsVerticalScrollIndicator={false}>
            <Field label="Title">
              <TextInput
                value={title}
                onChangeText={setTitle}
                placeholder="What did you do?"
                placeholderTextColor={theme.textSecondary}
                multiline
                style={[styles.input, styles.multiline, { color: theme.text, backgroundColor: theme.backgroundElement }]}
              />
            </Field>

            <Field label="Date">
              <View style={styles.dateRow}>
                <TextInput
                  value={date}
                  onChangeText={setDate}
                  placeholder="YYYY-MM-DD"
                  placeholderTextColor={theme.textSecondary}
                  autoCapitalize="none"
                  autoCorrect={false}
                  style={[styles.input, styles.dateInput, { color: theme.text, backgroundColor: theme.backgroundElement }]}
                />
                <Pressable
                  onPress={() => setDate(todayIso())}
                  style={({ pressed }) => [
                    styles.todayBtn,
                    { backgroundColor: theme.backgroundElement, opacity: pressed ? 0.7 : 1 },
                  ]}>
                  <ThemedText themeColor="text" style={styles.todayLabel}>
                    Today
                  </ThemedText>
                </Pressable>
              </View>
              {!isValidIsoDate(date) ? (
                <ThemedText themeColor="textSecondary" style={styles.hint}>
                  Use format YYYY-MM-DD
                </ThemedText>
              ) : null}
            </Field>

            <Field label="Tag">
              <TagPicker
                tags={tags}
                selectedTagId={tagId}
                onSelect={setTagId}
                onCreateTag={createTag}
              />
            </Field>

            <Field label="Notes URL (optional)">
              <TextInput
                value={url}
                onChangeText={setUrl}
                placeholder="https://www.notion.so/..."
                placeholderTextColor={theme.textSecondary}
                autoCapitalize="none"
                autoCorrect={false}
                style={[styles.input, { color: theme.text, backgroundColor: theme.backgroundElement }]}
              />
            </Field>

            <Field label="Description (optional)">
              <TextInput
                value={description}
                onChangeText={setDescription}
                placeholder="Extra detail..."
                placeholderTextColor={theme.textSecondary}
                multiline
                style={[styles.input, styles.multiline, { color: theme.text, backgroundColor: theme.backgroundElement }]}
              />
            </Field>

            {editingWin ? (
              <Pressable
                onPress={remove}
                style={({ pressed }) => [styles.deleteBtn, { opacity: pressed ? 0.7 : 1 }]}>
                <ThemedText style={styles.deleteLabel}>Delete win</ThemedText>
              </Pressable>
            ) : null}
          </ScrollView>

          <View style={styles.footer}>
            <Pressable
              onPress={save}
              disabled={!canSave}
              style={({ pressed }) => [
                styles.saveBtn,
                { backgroundColor: canSave ? theme.accent : theme.backgroundSelected, opacity: pressed ? 0.85 : 1 },
              ]}>
              <ThemedText style={[styles.saveLabel, { color: canSave ? '#0B0B0F' : theme.textSecondary }]}>
                {editingWin ? 'Save changes' : 'Save win'}
              </ThemedText>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <View style={styles.field}>
      <ThemedText themeColor="textSecondary" style={styles.fieldLabel}>
        {label}
      </ThemedText>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  dismissArea: {
    flex: 1,
  },
  sheet: {
    borderTopLeftRadius: Radius.lg,
    borderTopRightRadius: Radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.three,
    paddingBottom: Spacing.four,
    maxHeight: '90%',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.three,
  },
  heading: {
    fontSize: 20,
    fontWeight: '700',
  },
  headerAction: {
    fontSize: 15,
    fontWeight: '600',
  },
  body: {
    gap: Spacing.three,
    paddingBottom: Spacing.three,
  },
  field: {
    gap: Spacing.one,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  input: {
    fontSize: 15,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.two,
    paddingVertical: 10,
  },
  multiline: {
    minHeight: 48,
    textAlignVertical: 'top',
  },
  dateRow: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  dateInput: {
    flex: 1,
  },
  todayBtn: {
    paddingHorizontal: Spacing.three,
    justifyContent: 'center',
    borderRadius: Radius.md,
  },
  todayLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  hint: {
    fontSize: 12,
    marginTop: 2,
  },
  deleteBtn: {
    alignSelf: 'flex-start',
    paddingVertical: Spacing.two,
  },
  deleteLabel: {
    color: '#E66A6A',
    fontSize: 14,
    fontWeight: '600',
  },
  footer: {
    paddingTop: Spacing.two,
  },
  saveBtn: {
    paddingVertical: 14,
    borderRadius: Radius.md,
    alignItems: 'center',
  },
  saveLabel: {
    fontSize: 15,
    fontWeight: '700',
  },
});
