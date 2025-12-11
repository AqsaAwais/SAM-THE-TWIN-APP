import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';

function Journals({ navigation }) {
  const [entries, setEntries] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editId, setEditId] = useState(null);

  // Add or Update Entry
  const handleSave = () => {
    if (!title || !content) {
      Alert.alert("Error", "Please enter both title and content");
      return;
    }

    if (editId !== null) {
      setEntries(entries.map(entry =>
        entry.id === editId ? { ...entry, title, content } : entry
      ));
      setEditId(null);
    } else {
      const newEntry = {
        id: Date.now(),
        title,
        content,
        date: new Date().toLocaleString()
      };
      setEntries([newEntry, ...entries]);
    }
    setTitle("");
    setContent("");
  };

  // Edit Entry
  const handleEdit = (id) => {
    const entry = entries.find(e => e.id === id);
    setTitle(entry.title);
    setContent(entry.content);
    setEditId(id);
  };

  // Delete Entry
  const handleDelete = (id) => {
    Alert.alert(
      "Delete Entry",
      "Are you sure you want to delete this entry?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => setEntries(entries.filter(e => e.id !== id))
        }
      ]
    );
  };

  // Filtered entries by search
  const filteredEntries = entries.filter(e =>
    e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <View style={styles.journalCard}>
        {/* TOP BAR */}
        <View style={styles.journalsTopBar}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.navigate("Home")}>
            <Text style={styles.backButtonText}>⬅ Home</Text>
          </TouchableOpacity>
          <Text style={styles.heading}>Journal Entries</Text>
        </View>

        {/* Search */}
        <TextInput
          style={styles.journalSearch}
          placeholder="Search entries..."
          value={searchTerm}
          onChangeText={setSearchTerm}
        />

        {/* Entry Form */}
        <View style={styles.journalForm}>
          <TextInput
            style={styles.formInput}
            placeholder="Title"
            value={title}
            onChangeText={setTitle}
          />
          <TextInput
            style={styles.formTextarea}
            placeholder="Write your journal here..."
            value={content}
            onChangeText={setContent}
            multiline
            textAlignVertical="top"
          />
          <TouchableOpacity style={styles.formButton} onPress={handleSave}>
            <Text style={styles.formButtonText}>{editId !== null ? "Update" : "Add"}</Text>
          </TouchableOpacity>
        </View>

        {/* Entries List */}
        <ScrollView style={styles.journalList} showsVerticalScrollIndicator={true}>
          {filteredEntries.length === 0 ? (
            <Text style={styles.noEntries}>No entries found.</Text>
          ) : (
            filteredEntries.map(entry => (
              <View key={entry.id} style={styles.journalEntry}>
                <View style={styles.entryText}>
                  <Text style={styles.entryTitle}>{entry.title}</Text>
                  <Text style={styles.entryContent}>{entry.content}</Text>
                  <Text style={styles.entryDate}>{entry.date}</Text>
                </View>
                <View style={styles.entryActions}>
                  <TouchableOpacity style={styles.editButton} onPress={() => handleEdit(entry.id)}>
                    <Text style={styles.editButtonText}>Edit</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.deleteButton} onPress={() => handleDelete(entry.id)}>
                    <Text style={styles.deleteButtonText}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
        </ScrollView>
      </View>
    </View>
  );
}

export default Journals;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    backgroundColor: '#FAF7F2',
    padding: 20,
  },
  journalCard: {
    backgroundColor: 'white',
    width: '100%',
    flex: 1,
    padding: 20,
    borderRadius: 18,
    elevation: 5,
  },
  journalsTopBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  backButton: {
    padding: 8,
    paddingHorizontal: 18,
    backgroundColor: '#D6A84F',
    borderRadius: 10,
    marginRight: 15,
  },
  backButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    flex: 1,
  },
  journalSearch: {
    width: '100%',
    padding: 10,
    marginBottom: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    fontSize: 14,
  },
  journalForm: {
    marginBottom: 20,
  },
  formInput: {
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    fontSize: 16,
    marginBottom: 10,
  },
  formTextarea: {
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    fontSize: 16,
    height: 100,
    marginBottom: 10,
    textAlignVertical: 'top',
  },
  formButton: {
    backgroundColor: '#D6A84F',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  formButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  journalList: {
    maxHeight: 400,
  },
  journalEntry: {
    backgroundColor: '#FAF7F2',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E8E2D6',
  },
  entryText: {
    marginBottom: 10,
    paddingRight: 10,
  },
  entryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#3A3A3A',
  },
  entryContent: {
    fontSize: 14,
    marginBottom: 5,
    color: '#333',
  },
  entryDate: {
    fontSize: 12,
    color: '#888',
  },
  entryActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 10,
  },
  editButton: {
    padding: 8,
    paddingHorizontal: 15,
    borderRadius: 5,
    backgroundColor: '#D6A84F',
    marginRight: 10,
  },
  editButtonText: {
    fontSize: 14,
    color: 'white',
    fontWeight: 'bold',
  },
  deleteButton: {
    padding: 8,
    paddingHorizontal: 15,
    borderRadius: 5,
    backgroundColor: '#FF6B6B',
  },
  deleteButtonText: {
    fontSize: 14,
    color: 'white',
    fontWeight: 'bold',
  },
  noEntries: {
    textAlign: 'center',
    color: '#999',
    marginTop: 20,
    fontSize: 16,
  },
});